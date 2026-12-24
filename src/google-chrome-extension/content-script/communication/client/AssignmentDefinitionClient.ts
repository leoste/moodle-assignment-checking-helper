import type { AssignmentDefinitionLookup } from '../../../shared/business/types/AssignmentDefinitionLookup'
import ChromeMessageClient from '../../../shared/communication/client/ChromeMessageClient'
import { assignmentDefinitionChromeMessageGenerator } from '../../../shared/foundation/generator/AssignmentDefinitionChromeMessageGenerator'

class AssignmentDefinitionClient extends ChromeMessageClient {
  // Undefined when the service worker couldn't handle the message.
  async lookUpDefinition(moodleAssignmentId: string): Promise<AssignmentDefinitionLookup | undefined> {
    return this.send<AssignmentDefinitionLookup | undefined>(
      assignmentDefinitionChromeMessageGenerator.getLookUpDefinitionMessage(moodleAssignmentId),
    )
  }
}

export const assignmentDefinitionClient = new AssignmentDefinitionClient()
