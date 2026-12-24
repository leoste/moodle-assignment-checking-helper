import type { BasePayload } from '@shared/business/types/BasePayload'
import type { NewsPayload } from '@shared/business/types/NewsPayload'
import type { NewsSubscribePayload } from '@shared/business/types/NewsSubscribePayload'
import type { StudentNamePayload } from '@shared/business/types/StudentNamePayload'
import type {
  ASSIGNMENT_DEFINITIONS_GET_ALL,
  ASSIGNMENT_DEFINITIONS_LOOK_UP,
  ASSIGNMENT_DEFINITIONS_UPDATED,
  FILES_GET_SOURCES,
  FILES_UPDATE_CACHE,
  NEWS_REPORT,
  NEWS_SUBSCRIBE,
  PANEL_RELOAD,
  QUIZ_AUTO_GRADE_BEGIN,
  QUIZ_AUTO_GRADE_END,
  QUIZ_AUTO_GRADE_IS_ACTIVE,
  STUDENT_SUBMISSION_OPEN,
} from '../../foundation/constants/messages'
import type { AutoGradeIdPayload } from './AutoGradeIdPayload'
import type { FileCacheUpdatePayload } from './FileCacheUpdatePayload'
import type { MoodleAssignmentIdPayload } from './MoodleAssignmentIdPayload'

export type ChromeMessagePayloads = {
  [FILES_GET_SOURCES]: BasePayload
  [FILES_UPDATE_CACHE]: FileCacheUpdatePayload
  [ASSIGNMENT_DEFINITIONS_GET_ALL]: BasePayload
  [ASSIGNMENT_DEFINITIONS_UPDATED]: BasePayload
  [ASSIGNMENT_DEFINITIONS_LOOK_UP]: MoodleAssignmentIdPayload
  [STUDENT_SUBMISSION_OPEN]: StudentNamePayload
  [PANEL_RELOAD]: BasePayload
  [QUIZ_AUTO_GRADE_BEGIN]: AutoGradeIdPayload
  [QUIZ_AUTO_GRADE_END]: AutoGradeIdPayload
  [QUIZ_AUTO_GRADE_IS_ACTIVE]: AutoGradeIdPayload
  [NEWS_SUBSCRIBE]: NewsSubscribePayload
  [NEWS_REPORT]: NewsPayload
}
