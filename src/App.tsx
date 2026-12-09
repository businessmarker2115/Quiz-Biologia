import { useEffect, useRef, useState } from 'react'
import StartScreen from './components/StartScreen'
import QuestionCard from './components/QuestionCard'
import TrueFalseCard from './components/TrueFalseCard'
import ProgressBar from './components/ProgressBar'
import Feedback from './components/Feedback'
import SummaryScreen from './components/SummaryScreen'
import Icon from './components/Icon'
import { questions, shuffled, type Question, type Result } from './quiz'

const ids = new Set(questions.map(question => question.id))
const typeCount = new Set(questions.map(question => question.type)).size
const storageKey = 'zielnik-maturzysty'

type Preferences = { errors: string[]; random: boolean; dark: boolean }
function loadPreferences(): Preferences {
  const defaults = { errors: [], random: false, dark: false }
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    return {
      errors: Array.isArray(stored?.errors) ? [...new Set<string>(stored.errors.filter((id: string) => ids.has(id)))] : [],
      random: stored?.random === true,
      dark: stored?.dark === true,
    }
  } catch {
    return defaults
  }
}

export default function App() {
  const [preferences, setPreferences] = useState(loadPreferences)
  const [view, setView] = useState<'start' | 'quiz' | 'summary'>('start')
  const [retry, setRetry] = useState(false)
  const [queue, setQueue] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [selected, setSelected] = useState<number>()
  const [selections, setSelections] = useState<Record<number, boolean>>({})
  const [message, setMessage] = useState('')
  const firstMount = useRef(true)

  useEffect(() => {
    document.documentElement.lang = 'pl'
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.dark ? 'dark' : 'light'
    try { localStorage.setItem(storageKey, JSON.stringify(preferences)) } catch { /* Quiz works without local storage. */ }
  }, [preferences])

  useEffect(() => {
    if (firstMount.current) { firstMount.current = false; return }
    document.getElementById('screen-title')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [view, index])

  function start(onlyErrors: boolean) {
    const pool = onlyErrors ? questions.filter(question => preferences.errors.includes(question.id)) : questions
    if (!pool.length) return
    setQueue(preferences.random ? shuffled(pool) : pool)
    setRetry(onlyErrors)
    setIndex(0)
    setResults([])
    setSelected(undefined)
    setSelections({})
    setMessage('')
    setView('quiz')
  }

  const current = queue[index]
  const result = results[index]
  const checked = result !== undefined
  const ready = current?.type === 'single' ? selected !== undefined : current?.statements.length === Object.keys(selections).length
  const last = index === queue.length - 1

  function proceed() {
    if (!current) return
    if (checked) {
      if (last) setView('summary')
      else {
        setIndex(index + 1)
        setSelected(undefined)
        setSelections({})
      }
    } else if (ready) {
      const correct = current.type === 'single' ? selected === current.answer : current.statements.every((statement, i) => selections[i] === statement.answer)
      setResults(previous => [...previous, { question: current, correct }])
      setPreferences(previous => ({
        ...previous,
        errors: correct ? previous.errors.filter(id => id !== current.id) : [...new Set([...previous.errors, current.id])],
      }))
    }
  }

  const menu = () => { setMessage(''); setView('start') }

  return <div className="flex min-h-screen flex-col">
    <title>Mszaki i paprotniki – quiz maturalny | Zielnik Maturzysty</title>
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex min-h-[74px] w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-7">
        <button type="button" onClick={menu} aria-label="Zielnik Maturzysty – menu główne" className="flex min-h-11 items-center gap-2.5 rounded-lg text-left">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#23583c] text-[#e2efa6]"><Icon name="leaf" className="size-6"/></span>
          <span className="grid gap-0.5"><span className="font-display text-[1.2rem] leading-tight font-semibold tracking-tight sm:text-[1.34rem]">Zielnik Maturzysty</span><span className="text-sm leading-tight text-muted">Biologia</span></span>
        </button>
        <button type="button" aria-label="Tryb ciemny" aria-pressed={preferences.dark} onClick={() => setPreferences(previous => ({ ...previous, dark: !previous.dark }))} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-line bg-surface text-sm font-semibold text-ink hover:bg-wash sm:px-3.5">
          <Icon name={preferences.dark ? 'sun' : 'moon'} className="size-[18px] text-accent"/><span aria-hidden="true" className="hidden sm:inline">{preferences.dark ? 'Tryb jasny' : 'Tryb ciemny'}</span>
        </button>
      </div>
    </header>
    <main className={`mx-auto w-full flex-1 px-4 pt-5 pb-8 sm:px-7 sm:pt-8 ${view === 'start' ? 'max-w-[1200px]' : 'max-w-[860px]'}`}>
      {view === 'start' && <StartScreen total={questions.length} typeCount={typeCount} errors={preferences.errors.length} random={preferences.random} onRandom={random => setPreferences(previous => ({ ...previous, random }))} onStart={() => start(false)} onRetry={() => start(true)} onReset={() => { setPreferences(previous => ({ ...previous, errors: [] })); setMessage('Postępy zostały zresetowane.') }}/>}
      {view === 'quiz' && current && <>
        <button type="button" onClick={menu} className="mb-3 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-muted hover:bg-wash"><Icon name="back" className="size-4"/> Wróć do menu</button>
        <ProgressBar index={index} total={queue.length} correct={results.filter(item => item.correct).length} answered={checked} retry={retry}/>
        <section key={current.id} className="screen-enter mt-4 rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-7">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold text-muted">
            <span className="rounded-full bg-wash px-3 py-1 text-xs font-bold text-accent">{current.type === 'single' ? 'Jednokrotny wybór' : 'Prawda / Fałsz'}</span><span>{current.topic}</span>
          </div>
          {current.type === 'single' ? <QuestionCard question={current} selected={selected} onSelect={setSelected} checked={checked}/> : <TrueFalseCard question={current} selections={selections} onSelect={(i, value) => setSelections(previous => ({ ...previous, [i]: value }))} checked={checked}/>}
          {result && <Feedback correct={result.correct} explanation={current.explanation}/>}
          <div className="mt-5 flex justify-end">
            <button type="button" className="button button-primary w-full sm:w-auto sm:min-w-40" onClick={proceed} disabled={!checked && !ready}>
              {checked ? (last ? 'Zobacz wyniki' : 'Następne pytanie') : current.type === 'single' ? 'Dalej' : 'Sprawdź'} <Icon name="arrow" className="size-[18px]"/>
            </button>
          </div>
        </section>
      </>}
      {view === 'summary' && <SummaryScreen results={results} retry={retry} remaining={preferences.errors.length} onRetry={() => start(true)} onReplay={() => start(false)} onMenu={menu}/>}
      <p role="status" className="sr-only">{message}</p>
    </main>
    <footer className="border-t border-line">
      <div className="mx-auto flex min-h-16 w-full max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-muted sm:px-7">
        <span className="flex items-center gap-2 font-semibold"><Icon name="leaf" className="size-4 text-accent"/> Zielnik Maturzysty</span><span>Postępy zapisywane w tej przeglądarce.</span>
      </div>
    </footer>
  </div>
}
