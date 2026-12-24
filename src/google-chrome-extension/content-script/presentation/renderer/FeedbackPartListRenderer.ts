import type { FeedbackView } from '../../../shared/business/types/FeedbackView'
import { createAndAddChildElement } from '@shared/foundation/util/element-creation-helper'
import BaseRenderer from '@shared/presentation/renderer/BaseRenderer'
import FeedbackPartRenderer from './FeedbackPartRenderer'
import { translations } from '@shared/business/translations/translations'

export default class FeedbackPartListRenderer extends BaseRenderer {
  readonly #parentElement: HTMLElement
  readonly #feedback: FeedbackView
  readonly #onPartToggled: (partIndex: number, selected: boolean) => void

  constructor(
    parentElement: HTMLElement,
    feedback: FeedbackView,
    onPartToggled: (partIndex: number, selected: boolean) => void
  ) {
    super()

    this.#parentElement = parentElement
    this.#feedback = feedback
    this.#onPartToggled = onPartToggled
  }

  protected createRoot(): HTMLElement {
    return createAndAddChildElement(this.#parentElement, 'div', 'checking-helper-common-answer-section')
  }

  protected async renderContent(root: HTMLElement) {
    createAndAddChildElement(root, 'h3', null, `${this.#feedback.title} (${translations.feedback.points(this.#feedback.intended_max_points)})`)
    const list = createAndAddChildElement(root, 'ul', 'checking-helper-common-answer-list')

    for (const [index, part] of this.#feedback.parts.entries()) {
      await new FeedbackPartRenderer(list, part, selected => this.#onPartToggled(index, selected)).render()
    }
  }
}
