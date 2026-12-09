import type { SingleQuestion } from '../quiz'
import { AnswerMark, answerTone } from './Feedback'

export default function QuestionCard({ question, selected, onSelect, checked }: { question: SingleQuestion; selected?: number; onSelect: (n: number) => void; checked: boolean }) {
  return <>
    <h1 id="screen-title" tabIndex={-1} className="font-display text-[clamp(1.7rem,4vw,2.5rem)] leading-tight font-semibold tracking-tight outline-none">{question.prompt}</h1>
    <fieldset disabled={checked} className="mt-5 grid gap-2.5">
      <legend className="mb-3 text-sm text-muted">Wybierz jedną odpowiedź (A–D).</legend>
      {question.options.map((option, i) => {
        const correct = checked && question.answer === i
        const incorrect = checked && selected === i && !correct
        const style = correct || incorrect ? answerTone(correct) : selected === i ? 'border-accent bg-wash text-ink' : `border-line bg-surface ${checked ? '' : 'hover:border-accent hover:bg-quiet'}`
        return <label key={i} className={`answer-tap flex min-h-14 items-center gap-3 rounded-xl border px-3 py-2.5 text-sm font-semibold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent sm:px-4 ${style}`}>
          <input type="radio" name={`answer-${question.id}`} className="sr-only" checked={selected === i} onChange={() => onSelect(i)}/>
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-quiet text-ink" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
          <span><span className="sr-only">{String.fromCharCode(65 + i)}. </span>{option}</span>
          {(correct || incorrect) && <span className="ml-auto"><AnswerMark correct={correct}/></span>}
        </label>
      })}
    </fieldset>
  </>
}
