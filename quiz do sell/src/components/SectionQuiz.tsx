import { useEffect, useRef, useState } from 'react'
import StartScreen from './StartScreen'
import QuestionCard from './QuestionCard'
import TrueFalseCard from './TrueFalseCard'
import ProgressBar from './ProgressBar'
import Feedback from './Feedback'
import SummaryScreen from './SummaryScreen'
import Icon from './Icon'
import type { Section } from '../data/sections'
import type { Preferences } from '../preferences'
import { shuffled, type Question, type Result } from '../quiz'

type Props = {
  section: Section
  preferences: Preferences
  onPreferences: (update: (previous: Preferences) => Preferences) => void
  onHome: () => void
}

export default function SectionQuiz({ section, preferences, onPreferences, onHome }: Props) {
  const [view, setView] = useState<'start' | 'quiz' | 'summary'>('start')
  const [retry, setRetry] = useState(false)
  const [queue, setQueue] = useState<Question[]>([])
  const [index, setIndex] = useState(0)
  const [results, setResults] = useState<Result[]>([])
  const [selected, setSelected] = useState<number>()
  const [selections, setSelections] = useState<Record<number, boolean>>({})
  const [message, setMessage] = useState('')
  const firstMount = useRef(true)

  const sectionIds = new Set(section.questions.map(question => question.id))
  const sectionErrors = preferences.errors.filter(id => sectionIds.has(id))
  const typeCount = new Set(section.questions.map(question => question.type)).size

  useEffect(() => {
    if (firstMount.current) { firstMount.current = false; return }
    document.getElementById('screen-title')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [view, index])

  function start(onlyErrors: boolean) {
    const pool = onlyErrors ? section.questions.filter(question => preferences.errors.includes(question.id)) : section.questions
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
      onPreferences(previous => ({
        ...previous,
        errors: correct ? previous.errors.filter(id => id !== current.id) : [...new Set([...previous.errors, current.id])],
        solved: correct ? [...new Set([...previous.solved, current.id])] : previous.solved.filter(id => id !== current.id),
      }))
    }
  }

  function resetProgress() {
    onPreferences(previous => ({
      ...previous,
      errors: previous.errors.filter(id => !sectionIds.has(id)),
      solved: previous.solved.filter(id => !sectionIds.has(id)),
    }))
    setMessage('Postępy w tym dziale zostały zresetowane.')
  }

  const menu = () => { setMessage(''); setView('start') }

  return <>
    {view === 'start' && <StartScreen section={section} onHome={onHome} total={section.questions.length} typeCount={typeCount} errors={sectionErrors.length} random={preferences.random} onRandom={random => onPreferences(previous => ({ ...previous, random }))} onStart={() => start(false)} onRetry={() => start(true)} onReset={resetProgress}/>}
    {view !== 'start' && <div className="mx-auto w-full max-w-[860px]">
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
      {view === 'summary' && <SummaryScreen results={results} retry={retry} remaining={sectionErrors.length} onRetry={() => start(true)} onReplay={() => start(false)} onMenu={menu}/>}
    </div>}
    <p role="status" className="sr-only">{message}</p>
  </>
}
