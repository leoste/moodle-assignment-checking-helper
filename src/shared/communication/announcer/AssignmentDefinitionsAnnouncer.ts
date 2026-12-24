import BaseStatusAnnouncer from './BaseStatusAnnouncer'
import { ANNOUNCER_ASSIGNMENT_DEFINITIONS } from '../../foundation/constants/news'

class AssignmentDefinitionsAnnouncer extends BaseStatusAnnouncer {
  constructor() {
    super(ANNOUNCER_ASSIGNMENT_DEFINITIONS)
  }
}

export const assignmentDefinitionsAnnouncer = new AssignmentDefinitionsAnnouncer()
