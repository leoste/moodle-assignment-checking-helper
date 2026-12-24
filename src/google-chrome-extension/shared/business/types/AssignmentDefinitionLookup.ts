import type { AssignmentDefinition } from './AssignmentDefinition'
import type { BrokenAssignmentDefinitionFile } from './BrokenAssignmentDefinitionFile'

export interface AssignmentDefinitionLookup {
  folderChosen: boolean
  loaded: boolean
  definition: AssignmentDefinition | null
  brokenFiles: BrokenAssignmentDefinitionFile[]
}
