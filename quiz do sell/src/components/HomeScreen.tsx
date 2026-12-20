import { useState } from 'react'
import type { Section } from '../data/sections'
import { questionCount } from '../quiz'
import Icon from './Icon'

type Props = { sections: Section[]; solved: string[]; errors: string[] }

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX']
const grid = 'linear-gradient(#a9c98a26 1px, transparent 1px), linear-gradient(90deg, #a9c98a26 1px, transparent 1px)'
const fade = 'radial-gradient(ellipse at 78% 50%, #000 0%, transparent 72%)'

export default function HomeScreen({ sections, solved, errors }: Props) {
  const [photoUnavailable, setPhotoUnavailable] = useState(false)
  const solvedIds = new Set(solved)
  const errorIds = new Set(errors)
  const stats = sections.map((section, i) => ({
    section,
    number: roman[i] ?? String(i + 1),
    total: section.questions.length,
    done: section.questions.filter(question => solvedIds.has(question.id)).length,
    wrong: section.questions.filter(question => errorIds.has(question.id)).length,
  }))
  const available = stats.filter(item => item.total > 0)
  const upcoming = stats.filter(item => item.total === 0)
  const open = available
  const totalQuestions = open.reduce((sum, item) => sum + item.total, 0)
  const totalDone = open.reduce((sum, item) => sum + item.done, 0)
  const percent = totalQuestions ? Math.round(totalDone / totalQuestions * 100) : 0

  return <div className="screen-enter">
    <section className="hero-plate relative isolate overflow-hidden rounded-[1.65rem] text-[#f8f9eb] shadow-card">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: grid, backgroundSize: '34px 34px', maskImage: fade, WebkitMaskImage: fade }}/>
      <div className="grid items-center gap-8 px-6 py-9 sm:px-10 md:grid-cols-[1.25fr_.75fr] lg:grid-cols-[1.1fr_.9fr] md:py-12 lg:px-12">
        <div className="flex flex-col items-start">
          <div className="eyebrow inline-flex items-center gap-2 rounded-full border border-[#73936e] bg-[#234a34] px-3.5 py-2 text-[#e4efb8]"><Icon name="leaf" className="size-4"/> Biologia <span aria-hidden="true">·</span> Matura</div>
          <h1 id="screen-title" tabIndex={-1} className="mt-5 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[1] font-semibold tracking-[-.05em] outline-none">Wybierz dział,<br/><em className="font-semibold text-[#deeea7]">zacznij naukę</em></h1>
          <p className="mt-5 max-w-[46ch] text-base leading-relaxed text-[#eef2e1]">Quizy w stylu maturalnym podzielone na działy. Błędne odpowiedzi zapamiętujemy za Ciebie, żebyś mógł do nich wrócić.</p>
          <dl className="mt-7 grid w-full max-w-md grid-cols-3 gap-2.5">
            {[
              [`${open.length}/${sections.length}`, 'działów'],
              [String(totalQuestions), 'pytań'],
              [String(totalDone), 'opanowanych'],
            ].map(([value, label]) => <div key={label} className="rounded-xl border border-[#4f6f55] bg-white/5 px-3.5 py-2.5 backdrop-blur-sm">
              <dd className="font-display text-2xl leading-none font-semibold text-[#deeea7] tabular-nums">{value}</dd>
              <dt className="mt-1.5 font-mono text-[.68rem] font-bold tracking-[.14em] text-[#cfdcbc] uppercase">{label}</dt>
            </div>)}
          </dl>
        </div>
        <div className="flex flex-col items-center gap-7 lg:flex-row lg:justify-center lg:gap-5">
        <figure className="order-2 w-32 shrink-0 -rotate-6 rounded-lg bg-[#f8f9eb] p-1.5 text-[#1b3325] shadow-lg shadow-black/30 lg:order-1 lg:mt-10 xl:w-36">
          {photoUnavailable
            ? <span className="grid aspect-square place-items-center rounded bg-[#e8f0e4] px-1 text-center text-sm leading-tight">Zdjęcie niedostępne</span>
            : <img src={`${import.meta.env.BASE_URL}tosia.webp`} alt="Piesek Tosia z wystawionym językiem, leżący na kocu obok żółtej zabawki" width={560} height={560} className="aspect-square w-full rounded object-cover" onError={() => setPhotoUnavailable(true)}/>}
          <figcaption className="pt-1.5 pb-0.5 text-center text-xs leading-tight font-semibold sm:text-sm">Biologia z Tosią</figcaption>
        </figure>
        <div className="relative order-1 grid size-52 shrink-0 place-items-center sm:size-60 lg:order-2 lg:size-52 xl:size-60">
          <svg aria-hidden="true" viewBox="0 0 240 240" className="absolute inset-0 size-full" fill="none">
            <circle cx="120" cy="120" r="116" stroke="#c3d4a0" strokeOpacity=".35" strokeDasharray="2 6" className="origin-center motion-safe:animate-[spin_90s_linear_infinite]"/>
            <circle cx="120" cy="120" r="98" stroke="#c3d4a0" strokeOpacity=".22"/>
            <g className="-rotate-90 origin-center">
              <circle cx="120" cy="120" r="84" stroke="#ffffff" strokeOpacity=".14" strokeWidth="10"/>
              <circle cx="120" cy="120" r="84" stroke="#deeea7" strokeWidth="10" strokeLinecap="round" pathLength="100" strokeDasharray={`${percent} 100`} className={`motion-safe:transition-[stroke-dasharray] motion-safe:duration-700 ${percent === 0 ? 'invisible' : ''}`}/>
            </g>
            <path d="M120 8v10m0 204v10M8 120h10m204 0h10" stroke="#c3d4a0" strokeOpacity=".5" strokeLinecap="round"/>
          </svg>
          <p className="relative text-center" role="img" aria-label={`Opanowano ${totalDone} z ${totalQuestions} pytań, czyli ${percent}%`}>
            <span className="block font-display text-5xl leading-none font-semibold tabular-nums">{percent}<span className="text-2xl">%</span></span>
            <span className="mt-2 block font-mono text-[.68rem] font-bold tracking-[.16em] text-[#cfdcbc] uppercase">Twój postęp</span>
          </p>
        </div>
        </div>
      </div>
    </section>

    <section aria-labelledby="sections-title" className="mt-9">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5">
        <h2 id="sections-title" className="font-display text-[2rem] leading-tight font-semibold tracking-tight sm:text-[2.15rem]">Działy</h2>
        <p className="text-sm text-muted">Zgodne z podstawą programową do matury z biologii.</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {available.map(({ section, total, done, wrong, number }, i) => {
          const title = `${section.title} ${section.accent}`
          return <li key={section.slug} className="screen-enter" style={{ animationDelay: `${i * 70}ms` }}>
            <a href={`#/${section.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 hover:border-accent hover:shadow-[0_0_0_1px_var(--accent),0_20px_40px_-24px_var(--accent)]">
              <div className="flex items-start justify-between gap-2">
                <span className="grid size-12 place-items-center rounded-xl bg-wash text-accent transition-colors group-hover:bg-accent group-hover:text-surface"><Icon name={section.icon} className="size-6"/></span>
                {wrong > 0 && <span className="inline-flex items-center gap-1.5 rounded-full bg-bad-wash px-3 py-1 text-xs font-bold text-bad"><Icon name="repeat" className="size-3.5"/> Do powtórki: {wrong}</span>}
              </div>
              <p className="mt-4 font-mono text-xs font-bold tracking-[.16em] text-accent uppercase">Dział {number} <span aria-hidden="true">·</span> {section.category}</p>
              <h3 className="mt-1 font-display text-[1.6rem] leading-tight font-semibold">{title}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">{section.description}</p>
              <div className="mt-5">
                <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                  <span className="text-muted">Opanowane</span>
                  <span className="tabular-nums">{done}/{total}</span>
                </div>
                <div role="progressbar" aria-label={`Opanowane pytania w dziale ${title}`} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="h-2 overflow-hidden rounded-full bg-wash">
                  <div style={{ width: `${done / total * 100}%` }} className="h-full rounded-full bg-accent motion-safe:transition-[width] motion-safe:duration-500"/>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm font-bold">
                <span className="text-muted">{questionCount(total)}</span>
                <span className="inline-flex items-center gap-2 text-accent">Wejdź <Icon name="arrow" className="size-[18px] motion-safe:transition-transform motion-safe:group-hover:translate-x-1"/></span>
              </div>
            </a>
          </li>
        })}
      </ul>

      {upcoming.length > 0 && <>
        <h2 className="mt-10 mb-3 flex items-center gap-2 font-mono text-xs font-bold tracking-[.16em] text-muted uppercase"><Icon name="lock" className="size-3.5"/> Wkrótce <span className="tabular-nums">({upcoming.length})</span></h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.map(({ section, number }, i) => <li key={section.slug} className="screen-enter" style={{ animationDelay: `${(available.length + i) * 40}ms` }}>
            <div aria-disabled="true" className="flex h-full items-center gap-3.5 rounded-2xl border border-dashed border-line bg-quiet/60 p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-quiet text-muted"><Icon name={section.icon} className="size-5"/></span>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-[.7rem] font-bold tracking-[.16em] text-muted uppercase">Dział {number}</p>
                <h3 className="font-display text-lg leading-tight font-semibold text-muted">{section.title} {section.accent}</h3>
              </div>
            </div>
          </li>)}
        </ul>
      </>}
    </section>
  </div>
}
