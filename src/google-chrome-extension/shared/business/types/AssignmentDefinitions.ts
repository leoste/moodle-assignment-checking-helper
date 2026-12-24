import type { AssignmentDefinition } from './AssignmentDefinition'
import type { BrokenAssignmentDefinitionFile } from './BrokenAssignmentDefinitionFile'

export interface AssignmentDefinitions {
  definitions: AssignmentDefinition[]
  // The files in the definitions folder that couldn't be read as a definition.
  brokenFiles: BrokenAssignmentDefinitionFile[]
}
