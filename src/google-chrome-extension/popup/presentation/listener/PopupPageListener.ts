import Initialisable from '@shared/foundation/object/Initialisable'
import PopupPresenter from '../presenter/PopupPresenter'

class PopupPageListener extends Initialisable {
  #presenter: PopupPresenter | undefined

  protected override onInit(): undefined {
    this.#presenter = new PopupPresenter()
    void this.#presenter.start()
  }
}

export const popupPageListener = new PopupPageListener()
