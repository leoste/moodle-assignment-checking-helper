import * as vscode from 'vscode'
import BaseService from '@shared/service/BaseService'
import { translations } from '@shared/business/translations/translations'
import { logAnnouncer } from '@shared/communication/announcer/LogAnnouncer'
import { studentSubmissionAnnouncer } from '@shared/communication/announcer/StudentSubmissionAnnouncer'
import { getStudentSubmissionOpeningStatus, getStudentSubmissionStatus } from '@shared/business/rules/status-rules'
import type { VsCodeResponseStatus } from '@shared/business/types/VsCodeMessage'
import {
  RESPONSE_STATUS_NO_WORKSPACE,
  RESPONSE_STATUS_NOT_FOUND,
  RESPONSE_STATUS_NOTHING_OPENED,
  RESPONSE_STATUS_OK,
  RESPONSE_STATUS_REPLACED,
} from '@shared/foundation/constants/vscode-message'
import { PREVIOUS_OPENING_TIME_LIMIT_MS } from '../business/config/config'
import { canOpenMoreFiles, getEditorColumnOffset, isBinaryFile } from '../business/rules/student-files-rules'
import { settingsRepository } from '../repository/SettingsRepository'
import { studentSubmissionRepository } from '../repository/StudentSubmissionRepository'
import { workspaceProvider } from '../foundation/infrastructure/WorkspaceProvider'
import { editorProvider } from '../foundation/infrastructure/EditorProvider'
import { terminalProvider } from '../foundation/infrastructure/TerminalProvider'
import type { SubmissionFile } from '../business/types/SubmissionFile'

interface OpenResult {
  status: VsCodeResponseStatus
  // Shown as a popup when the lecturer has to do something about the result.
  popupText?: string
}

class StudentSubmissionService extends BaseService {
  #latestRequest = 0
  #latestOpening: Promise<void> = Promise.resolve()

  openStudentSubmission(studentName: string): Promise<VsCodeResponseStatus> {
    const request = ++this.#latestRequest
    const opening = this.#openAfter(this.#latestOpening, request, studentName)
    this.#latestOpening = opening.then(() => {}, () => {})
    return opening
  }

  async #openAfter(previousOpening: Promise<void>, request: number, studentName: string): Promise<VsCodeResponseStatus> {
    studentSubmissionAnnouncer.announceStatus(getStudentSubmissionOpeningStatus(studentName))
    await this.#waitForPrevious(previousOpening)
    if (this.#isReplaced(request)) return this.#reportReplaced(studentName)

    const { status, popupText } = await this.#open(request, studentName)
    if (this.#isReplaced(request)) return this.#reportReplaced(studentName)

    studentSubmissionAnnouncer.announceStatus({ ...getStudentSubmissionStatus(studentName, status), popupText })
    return status
  }

  async #waitForPrevious(previousOpening: Promise<void>): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined
    const timeLimit = new Promise<void>(resolve => {
      timer = setTimeout(() => {
        logAnnouncer.announceLogError(this, 'the previous opening did not stop in time, continuing without it')
        resolve()
      }, PREVIOUS_OPENING_TIME_LIMIT_MS)
    })
    await Promise.race([previousOpening, timeLimit])
    clearTimeout(timer)
  }

  #isReplaced(request: number): boolean {
    return request !== this.#latestRequest
  }

  #reportReplaced(studentName: string): VsCodeResponseStatus {
    logAnnouncer.announceLog(this, `opening "${studentName}" was replaced by a newer request`)
    return RESPONSE_STATUS_REPLACED
  }

  async #open(request: number, studentName: string): Promise<OpenResult> {
    if (!studentName) {
      logAnnouncer.announceLogError(this, 'no student name given')
      return { status: RESPONSE_STATUS_NOT_FOUND }
    }

    await this.#resetWorkspace()

    const studentSubmissionsFolder = studentSubmissionRepository.getStudentSubmissionsFolder()
    if (!studentSubmissionsFolder) {
      logAnnouncer.announceLogError(this, 'no workspace folder open')
      return { status: RESPONSE_STATUS_NO_WORKSPACE, popupText: translations.studentSubmission.noWorkspaceFolder }
    }

    const studentFolder = await studentSubmissionRepository.findStudentFolder(studentSubmissionsFolder, studentName)
    if (!studentFolder) {
      logAnnouncer.announceLogError(this, `no folder found for "${studentName}"`)
      return { status: RESPONSE_STATUS_NOT_FOUND, popupText: translations.studentSubmission.noStudentFolder(studentName) }
    }
    logAnnouncer.announceLog(this, `student folder of "${studentName}": ${studentFolder.fsPath}`)

    const { openSubDirectories } = await settingsRepository.getSettings()
    const files = await studentSubmissionRepository.getFiles(studentFolder, openSubDirectories)
    const openedCount = await this.#openFiles(request, files)
    logAnnouncer.announceLog(this, `opened ${openedCount} of ${files.length} file(s)`)
    return { status: openedCount > 0 ? RESPONSE_STATUS_OK : RESPONSE_STATUS_NOTHING_OPENED }
  }

  async #resetWorkspace(): Promise<void> {
    terminalProvider.closeAll()
    await workspaceProvider.collapseExplorer()
    await this.#settleModifiedFiles()
    await editorProvider.closeAll()
  }

  async #settleModifiedFiles(): Promise<void> {
    const { saveModifiedFiles } = await settingsRepository.getSettings()
    for (const document of editorProvider.getModifiedDocuments()) {
      if (!studentSubmissionRepository.isSubmissionFile(document.uri)) continue
      try {
        if (saveModifiedFiles) await editorProvider.save(document)
        else await editorProvider.discardChanges(document)
        logAnnouncer.announceLog(this, `${saveModifiedFiles ? 'saved' : 'discarded'} the changes of ${document.uri.fsPath}`)
      } catch (err) {
        logAnnouncer.announceLogError(this, `could not ${saveModifiedFiles ? 'save' : 'discard'} the changes of ${document.uri.fsPath}`, err)
      }
    }
  }

  async #openFiles(request: number, files: SubmissionFile[]): Promise<number> {
    let fileCount = 0
    for (const [dirUri, fileName] of files) {
      if (this.#isReplaced(request) || !canOpenMoreFiles(fileCount)) break
      const opened = await this.#openFile(dirUri, fileName, getEditorColumnOffset(fileCount))
      if (opened) fileCount++
    }
    return fileCount
  }

  async #openFile(dirUri: vscode.Uri, fileName: string, column: number): Promise<boolean> {
    const fileUri = vscode.Uri.joinPath(dirUri, fileName)
    try {
      await editorProvider.open(fileUri, column, isBinaryFile(fileName))
      return true
    } catch (err) {
      logAnnouncer.announceLogError(this, `could not open ${fileUri.fsPath}`, err)
      return false
    }
  }
}

export const studentSubmissionService = new StudentSubmissionService()
