import type { AssignmentDefinition } from '../../shared/business/types/AssignmentDefinition'
import type { AssignmentDefinitions } from '../../shared/business/types/AssignmentDefinitions'
import type { BrokenAssignmentDefinitionFile } from '../../shared/business/types/BrokenAssignmentDefinitionFile'
import type { FileSourceInfo } from '../../shared/business/types/FileSourceInfo'
import FileCacheRepository from './FileCacheRepository'
import checkAgainstSample from '../../shared/foundation/util/checkAgainstSample'
import sampleDefinition from '../../../definitions/sample-definition.json'
import { translations } from '@shared/business/translations/translations'
import { logAnnouncer } from '@shared/communication/announcer/LogAnnouncer'
import {
  ASSIGNMENT_DEFINITIONS_FILE_CACHE_KEY,
  ASSIGNMENT_DEFINITIONS_FOLDER_HANDLE_KEY,
} from '../../shared/foundation/constants/storage'

class AssignmentDefinitionRepository extends FileCacheRepository {
  readonly fileSourceInfo: FileSourceInfo = {
    displayName: translations.definitions.folderName,
    directoryHandleKey: ASSIGNMENT_DEFINITIONS_FOLDER_HANDLE_KEY,
    cacheKey: ASSIGNMENT_DEFINITIONS_FILE_CACHE_KEY,
  }

  async getAllDefinitions(): Promise<AssignmentDefinitions> {
    const definitions: AssignmentDefinition[] = []
    const brokenFiles: BrokenAssignmentDefinitionFile[] = []
    for (const file of await this.getFiles()) {
      let definition: unknown
      try {
        definition = JSON.parse(file.content)
      } catch (err) {
        logAnnouncer.announceLogError(this, `skipping definition file that is not valid JSON: ${file.name}`, err)
        brokenFiles.push({ name: file.name, mismatch: null })
        continue
      }

      const mismatches = checkAgainstSample(definition, sampleDefinition)
      if (mismatches.length > 0) {
        logAnnouncer.announceLogError(this, `skipping definition file that doesn't match the sample definition: ${file.name}`, mismatches)
        brokenFiles.push({ name: file.name, mismatch: mismatches[0] })
        continue
      }
      definitions.push(definition as AssignmentDefinition)
    }
    return { definitions, brokenFiles }
  }
}

export const assignmentDefinitionRepository = new AssignmentDefinitionRepository()
