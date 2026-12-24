import type BaseRepository from '@shared/repository/BaseRepository'
import { assignmentDefinitionRepository } from './AssignmentDefinitionRepository'
import { quizRepository } from './QuizRepository'
import { directoryHandleRepository } from '../../shared/repository/DirectoryHandleRepository'

export const repositories: readonly BaseRepository[] = [
  assignmentDefinitionRepository,
  quizRepository,
  directoryHandleRepository,
]

export default function initRepositories(): void {
  repositories.forEach(repository => repository.init())
}
