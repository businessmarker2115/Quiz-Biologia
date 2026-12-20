import Icon from './Icon'

export function AnswerMark({ correct }: { correct: boolean }) {
  return <span className="inline-flex items-center gap-1.5 text-sm font-bold">
    <Icon name={correct ? 'check' : 'close'} className="size-[18px]"/>
    <span className="sr-only">{correct ? 'Poprawna odpowiedź' : 'Błędna odpowiedź'}</span>
  </span>
}

export const answerTone = (correct: boolean) => correct ? 'border-good bg-good-wash text-good' : 'border-bad bg-bad-wash text-bad'

export default function Feedback({ correct, explanation }: { correct: boolean; explanation: string }) {
  return <div className="screen-enter mt-5 space-y-3">
    <p role="status" className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold ${answerTone(correct)}`}><Icon name={correct ? 'check' : 'close'}/>{correct ? 'Poprawna odpowiedź!' : 'Nie tym razem. Sprawdź poprawną odpowiedź.'}</p>
    <details className="group rounded-xl border border-line bg-quiet">
      <summary className="flex min-h-12 list-none items-center gap-2.5 rounded-xl px-4 py-2 text-sm font-bold [&::-webkit-details-marker]:hidden"><Icon name="bulb" className="size-[18px] text-accent"/> Wyjaśnienie <Icon name="chevron" className="ml-auto size-4 motion-safe:transition-transform group-open:rotate-180"/></summary>
      <p className="px-4 pb-4 text-sm leading-relaxed text-muted">{explanation}</p>
    </details>
  </div>
}
