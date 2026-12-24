import * as vscode from 'vscode'
import BaseInfrastructure from '@shared/foundation/infrastructure/BaseInfrastructure'

class EditorProvider extends BaseInfrastructure {
  async closeAll(): Promise<void> {
    await vscode.commands.executeCommand('workbench.action.closeAllEditors')
  }

  getModifiedDocuments(): vscode.TextDocument[] {
    return vscode.workspace.textDocuments.filter(document => document.isDirty)
  }

  async save(document: vscode.TextDocument): Promise<void> {
    if (!await document.save()) throw new Error('VS Code did not save the file')
  }

  async discardChanges(document: vscode.TextDocument): Promise<void> {
    await vscode.window.showTextDocument(document)
    await vscode.commands.executeCommand('workbench.action.files.revert')
  }

  // The column counts from 0, the first editor column. A binary file is opened in VS Code's own viewer for it.
  async open(fileUri: vscode.Uri, column: number, binary: boolean): Promise<void> {
    const options = { preview: false, viewColumn: vscode.ViewColumn.One + column, preserveFocus: false }
    if (binary) {
      await vscode.commands.executeCommand('vscode.open', fileUri, options)
    } else {
      const doc = await vscode.workspace.openTextDocument(fileUri)
      await vscode.window.showTextDocument(doc, options)
    }
  }
}

export const editorProvider = new EditorProvider()
