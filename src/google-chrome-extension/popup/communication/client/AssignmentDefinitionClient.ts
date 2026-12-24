import type { AssignmentDefinitions } from '../../../shared/business/types/AssignmentDefinitions'
import ChromeMessageClient from '../../../shared/communication/client/ChromeMessageClient'
import { assignmentDefinitionChromeMessageGenerator } from '../../../shared/foundation/generator/AssignmentDefinitionChromeMessageGenerator'

class AssignmentDefinitionClient extends ChromeMessageClient {
  async getAllDefinitions(): Promise<AssignmentDefinitions> {
    return this.send<AssignmentDefinitions>(assignmentDefinitionChromeMessageGenerator.getAllDefinitionsMessage())
  }

  async notifyDefinitionsUpdated(): Promise<void> {
    await this.sendToTabs(assignmentDefinitionChromeMessageGenerator.getDefinitionsUpdatedMessage())
  }
}

export const assignmentDefinitionClient = new AssignmentDefinitionClient()
