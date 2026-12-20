import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import HomeScreen from './components/HomeScreen'
import Landing from './components/Landing'
import PasswordGate, { isUnlocked } from './components/PasswordGate'
import SectionQuiz from './components/SectionQuiz'
import Icon from './components/Icon'
import { sections } from './data/sections'
import { loadPreferences, savePreferences } from './preferences'

const readRoute = () => location.hash.replace(/^#\/?/, '').split('/')[0]

export default function App() {
  const [preferences, setPreferences] = useState(loadPreferences)
  const [route, setRoute] = useState(readRoute)
  const [unlocked, setUnlocked] = useState(isUnlocked)
  const firstMount = useRef(true)

  useEffect(() => {
    document.documentElement.lang = 'pl'
    const sync = () => setRoute(readRoute())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = preferences.dark ? 'dark' : 'light'
    savePreferences(preferences)
  }, [preferences])

  const section = sections.find(item => item.slug === route && item.questions.length > 0)

  useEffect(() => {
    if (firstMount.current) { firstMount.current = false; return }
    document.getElementById('screen-title')?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [route])

  const goHome = () => { location.hash = unlocked ? '/dzialy' : '/' }
  const demoSlug = sections[0].slug
  const isLanding = route === ''
  const isDemo = route === demoSlug
  const protectedContent = section
    ? <SectionQuiz key={section.slug} section={section} preferences={preferences} onPreferences={setPreferences} onHome={goHome}/>
    : <HomeScreen sections={sections} solved={preferences.solved} errors={preferences.errors}/>

  return <div className="flex min-h-screen flex-col">
    <title>{section ? `${section.title} ${section.accent} – quiz maturalny | Zielnik Maturzysty` : 'Zielnik Maturzysty – quizy maturalne z biologii'}</title>
    <header className="border-b border-line bg-surface">
      <div className="mx-auto flex min-h-[74px] w-full max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-7">
        <button type="button" onClick={goHome} aria-label="Zielnik Maturzysty – wszystkie działy" className="flex min-h-11 items-center gap-2.5 rounded-lg text-left">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#23583c] text-[#e2efa6]"><Icon name="leaf" className="size-6"/></span>
          <span className="grid gap-0.5"><span className="font-display text-[1.2rem] leading-tight font-semibold tracking-tight sm:text-[1.34rem]">Zielnik Maturzysty</span><span className="text-sm leading-tight text-muted">Biologia</span></span>
        </button>
        <nav className="flex shrink-0 items-center gap-2 text-sm font-bold">
          <a href={`#/${demoSlug}`} className="hidden min-h-11 items-center rounded-xl px-3 text-accent hover:bg-wash sm:inline-flex">Darmowe demo</a>
          <a href="#/dzialy" className="inline-flex min-h-11 items-center rounded-xl bg-[#23583c] px-3.5 text-white hover:bg-[#19452e]">{unlocked ? 'Moje działy' : 'Pełny dostęp'}</a>
        </nav>
        <button type="button" aria-label="Tryb ciemny" aria-pressed={preferences.dark} onClick={() => setPreferences(previous => ({ ...previous, dark: !previous.dark }))} className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-line bg-surface text-sm font-semibold text-ink hover:bg-wash sm:px-3.5">
          <Icon name={preferences.dark ? 'sun' : 'moon'} className="size-[18px] text-accent"/><span aria-hidden="true" className="hidden sm:inline">{preferences.dark ? 'Tryb jasny' : 'Tryb ciemny'}</span>
        </button>
      </div>
    </header>
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-5 pb-8 sm:px-7 sm:pt-8">
      {isLanding
        ? <Landing sections={sections} unlocked={unlocked}/>
        : isDemo
          ? <SectionQuiz key={section!.slug} section={section!} preferences={preferences} onPreferences={setPreferences} onHome={() => { location.hash = '/' }}/>
          : <PasswordGate onUnlock={() => setUnlocked(true)}>{protectedContent}</PasswordGate>}
    </main>
    <footer className="border-t border-line">
      <div className="mx-auto flex min-h-16 w-full max-w-[1200px] flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm text-muted sm:px-7">
        <span className="flex items-center gap-2 font-semibold"><Icon name="leaf" className="size-4 text-accent"/> Zielnik Maturzysty</span><span>Postępy zapisywane w tej przeglądarce.</span>
      </div>
    </footer>
    <Analytics />
  </div>
}
