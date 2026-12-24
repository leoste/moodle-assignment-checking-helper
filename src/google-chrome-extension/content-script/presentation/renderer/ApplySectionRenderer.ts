import { createAndAddChildElement } from '@shared/foundation/util/element-creation-helper'
import BaseRenderer from '@shared/presentation/renderer/BaseRenderer'
import { translations } from '@shared/business/translations/translations'

export interface ApplySectionCallbacks {
  onApply: () => void
}

export default class ApplySectionRenderer extends BaseRenderer {
  readonly #parentElement: HTMLElement
  readonly #callbacks: ApplySectionCallbacks

  #gradeElement: HTMLElement | undefined
  #commentElement: HTMLElement | undefined

  constructor(parentElement: HTMLElement, callbacks: ApplySectionCallbacks) {
    super()

    this.#parentElement = parentElement
    this.#callbacks = callbacks
  }

  protected createRoot(): HTMLElement {
    return createAndAddChildElement(this.#parentElement, 'div', 'checking-helper-apply-section')
  }

  // A 2×2 grid: the grade and the comment, then the button and the hint.
  protected async renderContent(root: HTMLElement) {
    this.#gradeElement = createAndAddChildElement(root, 'div', ['checking-helper-text-section', 'checking-helper-apply-grade'])
    this.#commentElement = createAndAddChildElement(root, 'div', ['checking-helper-text-section', 'checking-helper-apply-comment'])

    const button = createAndAddChildElement(
      root,
      'button',
      ['checking-helper-apply-button','checking-helper-button', 'checking-helper-interactive'],
      translations.apply.button,
    ) as HTMLButtonElement
    button.type = 'button'
    button.addEventListener('click', this.#callbacks.onApply)

    createAndAddChildElement(root, 'div', 'checking-helper-hint', translations.apply.hint)
  }

  setPreview(grade: number, comment: string): void {
    this.#gradeElement!.textContent = translations.apply.grade(grade)
    this.#commentElement!.textContent = comment
  }
}
