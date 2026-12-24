import type BaseController from '@shared/communication/controller/BaseController'
import { assignmentDefinitionController } from './AssignmentDefinitionController'
import { fileCacheController } from './FileCacheController'
import { studentSubmissionController } from './StudentSubmissionController'
import { quizController } from './QuizController'

export const controllers: readonly BaseController[] = [
  fileCacheController,
  assignmentDefinitionController,
  studentSubmissionController,
  quizController,
]

export default function initControllers(): void {
  controllers.forEach(controller => controller.init())
}
