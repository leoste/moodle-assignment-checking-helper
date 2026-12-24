import type BaseService from '@shared/service/BaseService'
import { assignmentDefinitionService } from './AssignmentDefinitionService'
import { fileCacheService } from './FileCacheService'
import { studentSubmissionService } from './StudentSubmissionService'
import { quizService } from './QuizService'

export const services: readonly BaseService[] = [
  assignmentDefinitionService,
  fileCacheService,
  studentSubmissionService,
  quizService,
]

export default function initServices(): void {
  services.forEach(service => service.init())
}

/*
TODO: important before adding new features! this is regarding all services.
services essentially reflect abstract parts of the overall multi-extension project.
they are business logic in code essentially. so its important all services accurately reflect the intended structure.
verify that this is the case and if necessary, do changes.
this sort of stuff should also be documented in the main readme probably.
*/
