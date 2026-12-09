import { questionCount, type Result } from '../quiz'
import Icon from './Icon'

export default function SummaryScreen({ results, retry, remaining, onRetry, onReplay, onMenu }: {
  results: Result[]; retry: boolean; remaining: number; onRetry: () => void; onReplay: () => void; onMenu: () => void
}) {
  const missed = results.filter(result => !result.correct)
  const score = results.length - missed.length
  const percent = Math.round(score / results.length * 100)
  const message = percent === 100 ? 'Świetnie! Wszystkie odpowiedzi są poprawne.' : percent >= 60 ? 'Dobry wynik! Powtórka pomoże Ci utrwalić trudniejsze tematy.' : 'Każda próba pomaga się uczyć. Wróć do błędów i spróbuj ponownie.'
  return <section className="screen-enter rounded-[1.65rem] border border-line bg-surface p-5 shadow-card sm:p-8">
    <header className="text-center">
      <p className="eyebrow text-accent">{retry ? 'Powtórka błędów' : 'Quiz maturalny'}</p>
      <h1 id="screen-title" tabIndex={-1} className="mt-2 font-display text-4xl font-semibold tracking-tight outline-none sm:text-5xl">Twój wynik</h1>
      <div className="relative mx-auto mt-6 grid size-40 place-items-center">
        <svg aria-hidden="true" viewBox="0 0 120 120" className="absolute inset-0 size-full -rotate-90" fill="none">
          <circle cx="60" cy="60" r="53" strokeWidth="8" className="stroke-wash"/>
          <circle cx="60" cy="60" r="53" strokeWidth="8" strokeLinecap="round" pathLength="100" strokeDasharray={`${percent} 100`} className={`stroke-accent ${percent === 0 ? 'invisible' : ''}`}/>
        </svg>
        <p className="relative grid gap-1"><span className="font-display text-4xl leading-none font-semibold">{score}/{results.length}</span><span className="text-base font-bold text-accent">{percent}%</span></p>
      </div>
      <p className="mx-auto mt-5 max-w-[36ch] text-base leading-relaxed text-muted">{message}</p>
    </header>
    <div className="my-6 rounded-2xl border border-line bg-quiet p-4 sm:p-5">
      <h2 className="font-display text-xl font-semibold">{missed.length ? 'Pytania z błędami' : 'W tej sesji bez błędów'}</h2>
      {missed.length ? <ul className="mt-2 divide-y divide-line">
        {missed.map(({ question }) => <li key={question.id} className="flex items-start gap-2 py-3 text-sm leading-relaxed"><Icon name="close" className="mt-0.5 size-4 text-bad"/>{question.prompt}</li>)}
      </ul> : <p className="mt-2 flex items-start gap-2 text-sm leading-relaxed text-good"><Icon name="check" className="size-5"/>{remaining ? `Na liście nadal: ${questionCount(remaining)} do powtórki.` : 'Brak błędów – świetna robota!'}</p>}
    </div>
    <div className="flex flex-col flex-wrap justify-center gap-2.5 sm:flex-row">
      <button className="button button-primary" disabled={!remaining} onClick={onRetry}><Icon name="repeat" className="size-[18px]"/> Powtórz błędne pytania</button>
      <button className="button button-secondary" onClick={onReplay}><Icon name="play" className="size-[18px]"/> Zagraj ponownie</button>
      <button className="button button-secondary" onClick={onMenu}>Wróć do menu</button>
    </div>
  </section>
}
