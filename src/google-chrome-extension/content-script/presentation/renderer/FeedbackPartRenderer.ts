import type { FeedbackPartView } from '../../../shared/business/types/FeedbackPartView'
import { createAndAddChildElement } from '@shared/foundation/util/element-creation-helper'
import { createAndAddChildImage } from '../../../shared/foundation/util/element-creation-helper'
import BaseRenderer from '@shared/presentation/renderer/BaseRenderer'
import { translations } from '@shared/business/translations/translations'

const ADD_BUTTON_IMAGE_PATH = 'images/double-thumbs-up-emoji.png'
const ACTIVE_CLASS = 'checking-helper-active'
const INACTIVE_CLASS = 'checking-helper-inactive'

export default class FeedbackPartRenderer extends BaseRenderer {
  readonly #list: HTMLElement
  readonly #part: FeedbackPartView
  readonly #onToggled: (selected: boolean) => void
  #selected: boolean

  #addButton: HTMLImageElement | undefined

  constructor(list: HTMLElement, part: FeedbackPartView, onToggled: (selected: boolean) => void) {
    super()

    this.#list = list
    this.#part = part
    this.#onToggled = onToggled
    this.#selected = part.selected
  }

  protected createRoot(): HTMLElement {
    return createAndAddChildElement(this.#list, 'li', 'checking-helper-clickable-list-item')
  }

  protected async renderContent(root: HTMLElement) {
    const container = createAndAddChildElement(root, 'div', ['checking-helper-item-container', 'checking-helper-interactive'])
    createAndAddChildElement(container, 'div', 'checking-helper-text-section', this.#getDisplayText())
    const buttonsSection = createAndAddChildElement(container, 'div', 'checking-helper-buttons-section')

    this.#addButton = createAndAddChildImage(
      buttonsSection,
      ADD_BUTTON_IMAGE_PATH,
      ['checking-helper-add-button', this.#selected ? ACTIVE_CLASS : INACTIVE_CLASS],
    )
    container.addEventListener('click', this.#toggle)
  }

  #getDisplayText(): string | null {
    const lines: string[] = []
    if (this.#part.labelText) lines.push(this.#part.labelText)
    if (this.#part.selectedText) lines.push(translations.feedback.partSelectedText(this.#part.selectedText))
    if (this.#part.unselectedText) lines.push(translations.feedback.partUnselectedText(this.#part.unselectedText))
    if (this.#part.points) {
      const points = translations.feedback.points(this.#part.points)
      if (lines.length > 0) lines[0] += ` (${points})`
      else lines.push(`(${points})`)
    }
    return lines.length > 0 ? lines.join('\n') : null
  }

  #toggle = (): void => {
    this.#selected = !this.#selected
    this.#addButton!.classList.toggle(ACTIVE_CLASS, this.#selected)
    this.#addButton!.classList.toggle(INACTIVE_CLASS, !this.#selected)
    this.#onToggled(this.#selected)
  }
}
