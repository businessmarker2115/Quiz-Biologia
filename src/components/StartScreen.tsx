import { useRef, useState } from 'react'
import { questionCount } from '../quiz'
import BotanicalArt from './BotanicalArt'
import Icon from './Icon'
import type { Section } from '../data/sections'

type Props = {
  section: Pick<Section, 'title' | 'accent' | 'intro' | 'category'>
  onHome: () => void
  total: number
  typeCount: number
  errors: number
  random: boolean
  onRandom: (value: boolean) => void
  onStart: () => void
  onRetry: () => void
  onReset: () => void
}

export default function StartScreen({ section, onHome, total, typeCount, errors, random, onRandom, onStart, onRetry, onReset }: Props) {
  const resetDialog = useRef<HTMLDialogElement>(null)
  const [photoUnavailable, setPhotoUnavailable] = useState(false)
  return <div className="screen-enter">
    <button type="button" onClick={onHome} className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-muted hover:bg-wash"><Icon name="back" className="size-4"/> Wszystkie działy</button>
    <section className="hero-plate relative isolate grid overflow-hidden rounded-[1.65rem] text-[#f8f9eb] shadow-card md:min-h-[398px] md:grid-cols-[1fr_.98fr]">
      <div className="z-10 flex flex-col items-start justify-center px-6 pt-8 sm:px-10 sm:pt-10 md:py-11 lg:px-12">
        <div className="eyebrow inline-flex items-center gap-2 rounded-full border border-[#73936e] bg-[#234a34] px-3.5 py-2 text-[#e4efb8]"><Icon name="leaf" className="size-4"/> {section.category} <span aria-hidden="true">·</span> Quiz maturalny</div>
        <h1 id="screen-title" tabIndex={-1} className="mt-5 break-words font-display text-[clamp(2.2rem,6.2vw,5rem)] leading-[.99] font-semibold tracking-[-.055em] outline-none">{section.title}<br/><em className="font-semibold text-[#deeea7]">{section.accent}</em><span className="sr-only"> – quiz maturalny</span></h1>
        <p className="mt-5 max-w-[365px] text-base leading-relaxed text-[#eef2e1]">{section.intro}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#637e62] pt-4 text-sm font-semibold text-[#edf2dd]">
          <span className="inline-flex items-center gap-2"><Icon name="book" className="size-[18px] text-[#dbea9d]"/>{questionCount(total)} w bazie</span>
          <span className="hidden h-4 w-px bg-[#78906d] min-[365px]:block" aria-hidden="true"/>
          <span className="inline-flex items-center gap-2"><Icon name="layers" className="size-[18px] text-[#dbea9d]"/>{typeCount} typy zadań</span>
        </div>
      </div>
      <div className="relative mx-2 mt-1 h-56 sm:h-[270px] md:mx-0 md:mt-0 md:h-auto">
        <figure className="absolute inset-0">
          <BotanicalArt className="absolute inset-0 size-full md:-left-3 md:w-[calc(100%+0.75rem)]"/>
          <figcaption className="absolute right-3 bottom-3 flex items-center gap-2 text-sm font-medium text-[#e2eccb] sm:right-5 md:right-7 md:bottom-5"><span className="w-5 border-t border-[#a5bb8e]" aria-hidden="true"/> Ryc. 01 <span aria-hidden="true">·</span> Paproć i mech</figcaption>
        </figure>
        <figure className="absolute bottom-5 left-3.5 w-24 -rotate-6 rounded-lg bg-[#f8f9eb] p-1.5 text-[#1b3325] shadow-lg shadow-black/30 sm:bottom-6 sm:left-7 sm:w-28 md:bottom-8 md:left-3 lg:left-7">
          {photoUnavailable
            ? <span className="grid aspect-square place-items-center rounded bg-[#e8f0e4] px-1 text-center text-sm leading-tight">Zdjęcie niedostępne</span>
            : <img src={`${import.meta.env.BASE_URL}piesek.webp`} alt="Piesek z wystawionym językiem, obok zielonej zabawki" width={360} height={360} className="aspect-square w-full rounded object-cover" onError={() => setPhotoUnavailable(true)}/>}
          <figcaption className="pt-1 text-center text-sm leading-tight font-semibold">Tona</figcaption>
        </figure>
      </div>
    </section>

    <section aria-labelledby="modes-title" className="mt-8 sm:mt-9">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5">
        <h2 id="modes-title" className="font-display text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.15rem]">Wybierz tryb nauki</h2>
        <p className="text-sm text-muted">Nowa sesja lub powtórka trudnych pytań</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="grid size-11 place-items-center rounded-xl bg-[#e7efcb] text-[#264d32]"><Icon name="play"/></span>
            <span className="rounded-full bg-wash px-3 py-1 text-xs font-bold text-accent">{questionCount(total)}</span>
          </div>
          <h3 className="mt-3 font-display text-[1.65rem] leading-tight font-semibold">Pełny quiz</h3>
          <p className="mt-1.5 mb-5 flex-1 text-sm leading-6 text-muted">Rozwiąż wszystkie zadania i sprawdź swoją wiedzę.</p>
          <button className="button button-primary w-full justify-between px-4" onClick={onStart} disabled={!total}>Rozpocznij quiz <Icon name="arrow" className="size-[18px]"/></button>
        </article>
        <article className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <span className="grid size-11 place-items-center rounded-xl bg-wash text-accent"><Icon name="repeat"/></span>
            <span className="rounded-full bg-quiet px-3 py-1 text-xs font-bold text-muted">{errors ? `${questionCount(errors)} do powtórki` : 'Brak błędów'}</span>
          </div>
          <h3 className="mt-3 font-display text-[1.65rem] leading-tight font-semibold">Powtórka błędów</h3>
          <p className="mt-1.5 mb-5 flex-1 text-sm leading-6 text-muted">{errors ? 'Wróć do pytań, które sprawiły Ci trudność.' : 'Brak błędów – świetna robota!'}</p>
          <button className="button button-secondary w-full justify-between px-4" onClick={onRetry} disabled={!errors}>Powtórz błędy ({errors}) <Icon name="arrow" className="size-[18px]"/></button>
        </article>
      </div>
    </section>

    <section aria-label="Ustawienia quizu" className="mt-5 flex flex-col gap-2 rounded-2xl border border-line bg-surface px-4 py-2.5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
      <button type="button" role="switch" aria-checked={random} aria-labelledby="shuffle-label" onClick={() => onRandom(!random)} className="group flex min-h-11 items-center justify-between gap-3 rounded-lg text-left sm:justify-start">
        <Icon name="shuffle" className="size-[18px] text-accent"/>
        <span id="shuffle-label" className="mr-auto text-sm font-semibold">Losowa kolejność pytań</span>
        <span aria-hidden="true" className={`relative h-6 w-11 shrink-0 rounded-full border transition-colors ${random ? 'border-[#296344] bg-[#296344]' : 'border-muted bg-quiet'}`}>
          <span className={`absolute top-[3px] left-[3px] size-4 rounded-full motion-safe:transition-transform ${random ? 'translate-x-5 bg-white' : 'bg-muted'}`}/>
        </span>
      </button>
      <button type="button" onClick={() => resetDialog.current?.showModal()} className="flex min-h-11 items-center gap-2 self-start rounded-lg px-2 text-sm font-semibold text-muted hover:bg-quiet sm:self-auto"><Icon name="trash" className="size-[17px]"/> Resetuj postępy</button>
    </section>
    <dialog ref={resetDialog} aria-labelledby="reset-title" aria-describedby="reset-description" className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-line bg-surface p-6 text-ink shadow-xl backdrop:bg-black/50">
      <h2 id="reset-title" className="font-display text-2xl font-semibold">Zresetować postępy?</h2>
      <p id="reset-description" className="mt-2 text-sm leading-6 text-muted">Lista pytań do powtórki zostanie wyczyszczona na tym urządzeniu.</p>
      <div className="mt-5 flex flex-wrap justify-end gap-2">
        <button type="button" autoFocus className="button button-secondary" onClick={() => resetDialog.current?.close()}>Anuluj</button>
        <button type="button" className="button button-primary" onClick={() => { onReset(); resetDialog.current?.close() }}>Resetuj postępy</button>
      </div>
    </dialog>
  </div>
}
