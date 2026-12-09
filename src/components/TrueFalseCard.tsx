import type { TrueFalseQuestion } from '../quiz'
import { AnswerMark, answerTone } from './Feedback'

export default function TrueFalseCard({ question, selections, onSelect, checked }: { question: TrueFalseQuestion; selections: Record<number, boolean>; onSelect: (i: number, value: boolean) => void; checked: boolean }) {
  return <>
    <h1 id="screen-title" tabIndex={-1} className="font-display text-[clamp(1.7rem,4vw,2.5rem)] leading-tight font-semibold tracking-tight outline-none">{question.prompt}</h1>
    <p className="mt-2 text-sm leading-6 text-muted">Przy każdym stwierdzeniu zaznacz P (prawda) lub F (fałsz).</p>
    <ol className="mt-5 grid gap-2.5">
      {question.statements.map((statement, i) => <li key={i} className="rounded-xl border border-line bg-surface p-3 sm:px-4">
        <fieldset disabled={checked} aria-labelledby={`statement-${i}`} className="flex min-w-0 flex-wrap items-center justify-between gap-3 sm:flex-nowrap">
          <p id={`statement-${i}`} className="flex gap-2.5 text-sm leading-relaxed font-semibold"><span aria-hidden="true" className="text-accent">{i + 1}.</span>{statement.text}</p>
          <div className="flex shrink-0 gap-2">
            {[true, false].map(value => {
              const correct = checked && value === statement.answer
              const incorrect = checked && selections[i] === value && !correct
              const style = correct || incorrect ? answerTone(correct) : selections[i] === value ? 'border-accent bg-wash' : `border-line bg-quiet ${checked ? '' : 'hover:border-accent hover:bg-wash'}`
              return <label key={String(value)} className={`answer-tap flex min-h-11 min-w-12 items-center justify-center gap-0.5 rounded-lg border px-2 text-sm font-bold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent ${style}`}>
                <input type="radio" name={`answer-${question.id}-${i}`} className="sr-only" checked={selections[i] === value} onChange={() => onSelect(i, value)}/>
                <span aria-hidden="true">{value ? 'P' : 'F'}</span><span className="sr-only">{value ? 'Prawda' : 'Fałsz'}</span>
                {(correct || incorrect) && <AnswerMark correct={correct}/>}
              </label>
            })}
          </div>
        </fieldset>
      </li>)}
    </ol>
  </>
}
