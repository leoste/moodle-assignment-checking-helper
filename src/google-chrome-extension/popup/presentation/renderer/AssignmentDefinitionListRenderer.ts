import type { AssignmentDefinition } from '../../../shared/business/types/AssignmentDefinition'
import BaseRenderer from '@shared/presentation/renderer/BaseRenderer'
import { createAndAddChildElement } from '@shared/foundation/util/element-creation-helper'
import { translations } from '@shared/business/translations/translations'

export default class AssignmentDefinitionListRenderer extends BaseRenderer {
  readonly #parentElement: HTMLElement
  readonly #definitions: AssignmentDefinition[]

  constructor(parentElement: HTMLElement, definitions: AssignmentDefinition[]) {
    super()
    this.#parentElement = parentElement
    this.#definitions = definitions
  }

  protected createRoot(): HTMLElement {
    return createAndAddChildElement(this.#parentElement, 'div')
  }

  protected async renderContent(root: HTMLElement): Promise<void> {
    if (this.#definitions.length === 0) {
      createAndAddChildElement(root, 'div', 'text', translations.definitions.noneFound)
      return
    }

    for (const [index, group] of this.#groupByCourseCode().entries()) {
      if (index > 0) createAndAddChildElement(root, 'hr')
      const list = createAndAddChildElement(root, 'ul', 'definition-list')
      for (const definition of group) {
        const courseCode = definition.course_code ?? translations.definitions.noCourseCode
        createAndAddChildElement(list, 'li', null, `${courseCode} - ${definition.name} (${definition.moodleIds.join(', ')})`)
      }
    }
  }

  #groupByCourseCode(): AssignmentDefinition[][] {
    const groups = new Map<string | undefined, AssignmentDefinition[]>()
    for (const definition of this.#definitions) {
      const group = groups.get(definition.course_code) ?? []
      group.push(definition)
      groups.set(definition.course_code, group)
    }
    return [...groups.entries()]
      .sort(([a], [b]) => a === undefined ? 1 : b === undefined ? -1 : a.localeCompare(b))
      .map(([, group]) => group.sort((a, b) => a.name.localeCompare(b.name)))
  }
}
