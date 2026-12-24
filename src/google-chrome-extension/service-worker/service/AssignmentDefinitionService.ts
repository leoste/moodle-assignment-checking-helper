import type { AssignmentDefinitions } from '../../shared/business/types/AssignmentDefinitions'
import type { AssignmentDefinitionLookup } from '../../shared/business/types/AssignmentDefinitionLookup'
import { assignmentDefinitionRepository } from '../repository/AssignmentDefinitionRepository'
import { directoryHandleRepository } from '../../shared/repository/DirectoryHandleRepository'
import BaseService from '@shared/service/BaseService'

class AssignmentDefinitionService extends BaseService {
  async getAllDefinitions(): Promise<AssignmentDefinitions> {
    return assignmentDefinitionRepository.getAllDefinitions()
  }

  async lookUpDefinition(moodleAssignmentId: string): Promise<AssignmentDefinitionLookup> {
    const { definitions, brokenFiles } = await assignmentDefinitionRepository.getAllDefinitions()
    const moodleId = Number(moodleAssignmentId)
    return {
      folderChosen: await directoryHandleRepository.getDirectoryHandle(assignmentDefinitionRepository.fileSourceInfo) !== undefined,
      loaded: await assignmentDefinitionRepository.getUpdatedAt() !== null,
      definition: definitions.find(d => d.moodleIds.includes(moodleId)) ?? null,
      brokenFiles,
    }
  }
}

export const assignmentDefinitionService = new AssignmentDefinitionService()
