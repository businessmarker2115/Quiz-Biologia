import data from './data/questions.json'

type BaseQuestion = { id: string; topic: string; prompt: string; explanation: string }
export type SingleQuestion = BaseQuestion & { type: 'single'; options: string[]; answer: number }
export type TrueFalseQuestion = BaseQuestion & { type: 'true-false'; statements: { text: string; answer: boolean }[] }
export type Question = SingleQuestion | TrueFalseQuestion
export type Result = { question: Question; correct: boolean }

export const questions = data as Question[]

export function shuffled<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function questionCount(count: number) {
  const ending = count % 10, teen = count % 100
  return `${count} ${count === 1 ? 'pytanie' : ending >= 2 && ending <= 4 && (teen < 12 || teen > 14) ? 'pytania' : 'pytań'}`
}
