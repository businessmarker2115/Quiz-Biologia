import Icon from './Icon'

export default function ProgressBar({ index, total, correct, answered, retry }: { index: number; total: number; correct: number; answered: boolean; retry: boolean }) {
  const completed = index + Number(answered)
  return <section aria-label="Postęp quizu" className="rounded-2xl border border-line bg-surface px-4 py-4 shadow-card sm:px-6">
    <div className="mb-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="text-sm font-bold">Pytanie {index + 1} / {total}</p>
        {retry && <span className="inline-flex items-center gap-1.5 rounded-full bg-wash px-2.5 py-1 text-xs font-bold text-accent"><Icon name="repeat" className="size-3.5"/> Powtórka błędów</span>}
      </div>
      <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-good"><Icon name="check" className="size-4"/> Poprawne: {correct}</p>
    </div>
    <div role="progressbar" aria-label="Udzielone odpowiedzi" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} className="h-2 overflow-hidden rounded-full bg-wash">
      <div style={{ width: `${completed / total * 100}%` }} className="h-full rounded-full bg-accent motion-safe:transition-[width] motion-safe:duration-500"/>
    </div>
  </section>
}
