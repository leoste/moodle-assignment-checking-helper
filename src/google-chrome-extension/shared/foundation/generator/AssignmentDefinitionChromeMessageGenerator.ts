import ChromeMessageGenerator from './ChromeMessageGenerator'
import {
  ASSIGNMENT_DEFINITIONS_GET_ALL,
  ASSIGNMENT_DEFINITIONS_LOOK_UP,
  ASSIGNMENT_DEFINITIONS_UPDATED,
} from '../../foundation/constants/messages'
import type { BasePayload } from '@shared/business/types/BasePayload'
import type { ChromeMessage } from '../../business/types/ChromeMessage'
import type { MoodleAssignmentIdPayload } from '../../business/types/MoodleAssignmentIdPayload'

class AssignmentDefinitionChromeMessageGenerator extends ChromeMessageGenerator {
  getAllDefinitionsMessage(): ChromeMessage<BasePayload> {
    return this.makeMessage(ASSIGNMENT_DEFINITIONS_GET_ALL, {})
  }

  getDefinitionsUpdatedMessage(): ChromeMessage<BasePayload> {
    return this.makeMessage(ASSIGNMENT_DEFINITIONS_UPDATED, {})
  }

  getLookUpDefinitionMessage(moodleAssignmentId: string): ChromeMessage<MoodleAssignmentIdPayload> {
    return this.makeMessage(ASSIGNMENT_DEFINITIONS_LOOK_UP, { moodleAssignmentId })
  }
}

export const assignmentDefinitionChromeMessageGenerator = new AssignmentDefinitionChromeMessageGenerator()
