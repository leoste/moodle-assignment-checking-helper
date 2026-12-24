import QuizPageManager from './QuizPageManager'
import type QuizQuestionBox from './QuizQuestionBox'

export default class QuizReviewPageManager extends QuizPageManager {
  getManualGradedQuestions(): QuizQuestionBox[] {
    return this.getManualGradedBoxes()
  }
}
