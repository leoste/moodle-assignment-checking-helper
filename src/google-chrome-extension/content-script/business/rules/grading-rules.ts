import type { Feedback } from '../../../shared/business/types/Feedback'
import { getPartCommentText, getPartPoints } from './feedback-rules'

const MIN_GRADE = 0
const GRADE_STEPS_PER_POINT = 10

export function calculateGrade(feedback: Feedback[], selection: boolean[][]): number {
  const totalPoints = feedback.reduce((sum, group, groupIndex) => {
    return sum + group.parts.reduce((ps, part, partIndex) => {
      return ps + getPartPoints(part, selection[groupIndex][partIndex])
    }, 0)
  }, 0)
  return Math.max(roundGrade(totalPoints), MIN_GRADE)
}

function roundGrade(grade: number): number {
  return Math.round(grade * GRADE_STEPS_PER_POINT) / GRADE_STEPS_PER_POINT
}

export function buildComment(prefix: string, feedback: Feedback[], selection: boolean[][]): string {
  const texts: string[] = []
  if (prefix) texts.push(prefix)
  for (const [groupIndex, group] of feedback.entries()) {
    for (const [partIndex, part] of group.parts.entries()) {
      const text = getPartCommentText(part, selection[groupIndex][partIndex])
      if (text) texts.push(text)
    }
  }
  return texts.join('\n')
}
