import { createAndAddChildElement } from '@shared/foundation/util/element-creation-helper'
import BaseRenderer from '@shared/presentation/renderer/BaseRenderer'
import { translations } from '@shared/business/translations/translations'

export default class AutoGradeButtonRenderer extends BaseRenderer {
  readonly #parentElement: HTMLElement
  readonly #onClick: () => void

  constructor(parentElement: HTMLElement, onClick: () => void) {
    super()
    this.#parentElement = parentElement
    this.#onClick = onClick
  }

  protected createRoot(): HTMLElement {
    const button = createAndAddChildElement(
      this.#parentElement,
      'button',
      ['checking-helper-auto-max-button', 'checking-helper-button', 'checking-helper-interactive'],
      translations.quizAutoGrade.assignMaxPoints,
    )
    button.addEventListener('click', this.#onClick)
    return button
  }
}
