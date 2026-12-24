import ChromeMessageController from '../../../shared/communication/controller/ChromeMessageController'
import { assignmentDefinitionService } from '../../service/AssignmentDefinitionService'
import { ASSIGNMENT_DEFINITIONS_GET_ALL, ASSIGNMENT_DEFINITIONS_LOOK_UP } from '../../../shared/foundation/constants/messages'

class AssignmentDefinitionController extends ChromeMessageController {
  protected override onInit(): undefined {
    this.addMessageHandler(ASSIGNMENT_DEFINITIONS_GET_ALL, async () =>
      assignmentDefinitionService.getAllDefinitions()
    )

    this.addMessageHandler(ASSIGNMENT_DEFINITIONS_LOOK_UP, async ({ moodleAssignmentId }) => {
      return assignmentDefinitionService.lookUpDefinition(moodleAssignmentId)
    })
  }
}

export const assignmentDefinitionController = new AssignmentDefinitionController()
