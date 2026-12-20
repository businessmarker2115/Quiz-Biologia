import type { Section } from '../data/sections'
import { questionCount } from '../quiz'
import Icon from './Icon'

/*
  KONTAKT DO SPRZEDAŻY — Marek: uzupełnij przed publikacją.
  Wpisz np. link do Instagrama/Messengera i tekst przycisku.
  Przykład: CONTACT_HREF = 'https://instagram.com/twoj.profil'
*/
const CONTACT_HREF = 'https://ig.me/m/zielnik.maturzysty'
const CONTACT_LABEL = 'Napisz wiadomość i kup dostęp'

const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII']
const grid = 'linear-gradient(#a9c98a26 1px, transparent 1px), linear-gradient(90deg, #a9c98a26 1px, transparent 1px)'
const fade = 'radial-gradient(ellipse at 78% 50%, #000 0%, transparent 72%)'

type Props = { sections: Section[]; unlocked: boolean }

export default function Landing({ sections, unlocked }: Props) {
  const available = sections.map((section, i) => ({ section, number: roman[i] ?? String(i + 1) })).filter(item => item.section.questions.length > 0)
  const upcoming = sections.map((section, i) => ({ section, number: roman[i] ?? String(i + 1) })).filter(item => item.section.questions.length === 0)
  const totalQuestions = available.reduce((sum, item) => sum + item.section.questions.length, 0)
  const demo = sections[0]

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return <div className="screen-enter">
    <section className="hero-plate relative isolate overflow-hidden rounded-[1.65rem] text-[#f8f9eb] shadow-card">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-60" style={{ backgroundImage: grid, backgroundSize: '34px 34px', maskImage: fade, WebkitMaskImage: fade }}/>
      <div className="grid items-center gap-8 px-6 py-9 sm:px-10 md:grid-cols-[1.25fr_.75fr] md:py-12 lg:px-12">
        <div className="flex flex-col items-start">
          <div className="eyebrow inline-flex items-center gap-2 rounded-full border border-[#73936e] bg-[#234a34] px-3.5 py-2 text-[#e4efb8]"><Icon name="leaf" className="size-4"/> Biologia <span aria-hidden="true">·</span> Matura</div>
          <h1 id="screen-title" tabIndex={-1} className="mt-5 font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[1] font-semibold tracking-[-.05em] outline-none">Biologia na maturę,<br/><em className="font-semibold text-[#deeea7]">dział po dziale</em></h1>
          <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-[#eef2e1]">Bez lania wody. Quizy w stylu maturalnym z wyjaśnieniami do każdej odpowiedzi. Błędne odpowiedzi zapamiętujemy za Ciebie, żebyś mógł do nich wrócić, aż je opanujesz.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={`#/${demo.slug}`} className="button bg-[#deeea7] text-[#173b2a] hover:bg-[#eef6c8]">Sprawdź darmowy dział: {demo.title} {demo.accent}</a>
            <button type="button" onClick={() => scrollTo('cennik')} className="button border border-[#73936e] bg-white/5 text-[#f8f9eb] hover:bg-white/10">Pełny dostęp — 49 zł</button>
          </div>
          <dl className="mt-7 grid w-full max-w-md grid-cols-3 gap-2.5">
            {[
              [`${available.length}/${sections.length}`, 'działów gotowych'],
              [String(totalQuestions), 'pytań'],
              ['49 zł', 'do matury'],
            ].map(([value, label]) => <div key={label} className="rounded-xl border border-[#4f6f55] bg-white/5 px-3.5 py-2.5 backdrop-blur-sm">
              <dd className="font-display text-2xl leading-none font-semibold text-[#deeea7] tabular-nums">{value}</dd>
              <dt className="mt-1.5 font-mono text-[.68rem] font-bold tracking-[.14em] text-[#cfdcbc] uppercase">{label}</dt>
            </div>)}
          </dl>
        </div>
        <div className="flex justify-center">
          <figure className="w-44 -rotate-6 rounded-lg bg-[#f8f9eb] p-1.5 text-[#1b3325] shadow-lg shadow-black/30 sm:w-52">
            <img src={`${import.meta.env.BASE_URL}tosia.webp`} alt="Piesek Tosia z wystawionym językiem, leżący na kocu obok żółtej zabawki" width={560} height={560} className="aspect-square w-full rounded object-cover"/>
            <figcaption className="pt-1.5 pb-0.5 text-center text-sm leading-tight font-semibold">Biologia z Tosią</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section aria-labelledby="co-dostajesz" className="mt-10">
      <h2 id="co-dostajesz" className="font-display text-[2rem] leading-tight font-semibold tracking-tight">Co dostajesz</h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Działy jak w podstawie programowej', 'Pytania ułożone działami I–XVIII, w tej samej kolejności co na maturze.'],
          ['Wyjaśnienia, nie tylko „dobrze/źle”', 'Każda odpowiedź ma krótkie wyjaśnienie i typową pułapkę, na którą łapią się maturzyści.'],
          ['Powtórka błędów', 'Błędne odpowiedzi zapisują się automatycznie i wracasz do nich jednym kliknięciem.'],
          ['Postęp na telefonie i komputerze', 'Działa w przeglądarce, bez instalacji. Postępy zapisują się na urządzeniu.'],
        ].map(([title, text]) => <li key={title} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
          <h3 className="font-display text-lg leading-tight font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
        </li>)}
      </ul>
    </section>

    <section aria-labelledby="dzialy-landing" className="mt-10">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1.5">
        <h2 id="dzialy-landing" className="font-display text-[2rem] leading-tight font-semibold tracking-tight">Działy</h2>
        <p className="text-sm text-muted">Dział I jest darmowy. Reszta w pełnym dostępie, kolejne działy dokładamy w cenie.</p>
      </div>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {available.map(({ section, number }) => <li key={section.slug} className="flex items-center gap-3.5 rounded-2xl border border-line bg-surface p-4 shadow-card">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-wash text-accent"><Icon name={section.icon} className="size-5"/></span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[.7rem] font-bold tracking-[.16em] text-accent uppercase">Dział {number} · {questionCount(section.questions.length)}</p>
            <h3 className="font-display text-lg leading-tight font-semibold">{section.title} {section.accent}</h3>
          </div>
          {section.slug === demo.slug
            ? <a href={`#/${section.slug}`} className="shrink-0 rounded-full bg-wash px-3 py-1 text-xs font-bold text-accent hover:underline">Za darmo</a>
            : <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-quiet px-3 py-1 text-xs font-bold text-muted"><Icon name="lock" className="size-3.5"/> Pełna wersja</span>}
        </li>)}
        {upcoming.map(({ section, number }) => <li key={section.slug} className="flex items-center gap-3.5 rounded-2xl border border-dashed border-line bg-quiet/60 p-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-quiet text-muted"><Icon name={section.icon} className="size-5"/></span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[.7rem] font-bold tracking-[.16em] text-muted uppercase">Dział {number} · wkrótce</p>
            <h3 className="font-display text-lg leading-tight font-semibold text-muted">{section.title} {section.accent}</h3>
          </div>
        </li>)}
      </ul>
    </section>

    <section id="cennik" aria-labelledby="cennik-title" className="mt-10 scroll-mt-6 rounded-[1.65rem] border border-line bg-surface p-6 shadow-card sm:p-10">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2 id="cennik-title" className="font-display text-[2rem] leading-tight font-semibold tracking-tight">Pełny dostęp</h2>
          <p className="mt-3 text-sm leading-6 text-muted">Wszystkie gotowe działy ({available.length} działów, {totalQuestions} pytań) i kolejne dokładane w cenie, aż do matury. Najpierw sprawdź darmowy dział {demo.title} {demo.accent} — bez konta i bez hasła.</p>
          <ul className="mt-4 grid gap-2 text-sm leading-6">
            <li>✓ Dostęp do matury, aktualizacje działów w cenie</li>
            <li>✓ Płatność BLIK, hasło dostajesz w wiadomości zwrotnej</li>
            <li>✓ Działa na telefonie i komputerze</li>
          </ul>
        </div>
        <div className="rounded-2xl bg-wash p-6 text-center">
          <p className="font-display text-6xl leading-none font-semibold tabular-nums">49 <span className="text-3xl">zł</span></p>
          <p className="mt-2 text-sm font-semibold text-muted">jednorazowo, do matury</p>
          <p className="mt-3 text-sm font-semibold text-muted">albo <span className="text-base font-bold text-ink">19 zł / miesiąc</span> — tańszy start, płacisz BLIK-iem co miesiąc</p>
          {CONTACT_HREF
            ? <a href={CONTACT_HREF} target="_blank" rel="noreferrer" className="button button-primary mt-5 w-full">{CONTACT_LABEL}</a>
            : <p className="mt-5 rounded-xl border border-dashed border-line bg-surface px-4 py-3 text-sm font-semibold text-muted">Sprzedaż rusza wkrótce — najpierw wypróbuj darmowy dział.</p>}
          <a href="#/dzialy" className="mt-3 inline-block text-sm font-bold text-accent hover:underline">{unlocked ? 'Przejdź do działów' : 'Mam już hasło — odblokuj quiz'}</a>
        </div>
      </div>
    </section>

    <section aria-labelledby="faq-title" className="mt-10">
      <h2 id="faq-title" className="font-display text-[2rem] leading-tight font-semibold tracking-tight">Pytania i odpowiedzi</h2>
      <div className="mt-4 grid gap-3">
        {[
          ['Czy to zastąpi podręcznik?', 'Nie. Zielnik to trening pytań i wyłapywanie braków: robisz dział, widzisz wyjaśnienia i wracasz do błędów. Teorię doczytujesz z podręcznika albo notatek.'],
          ['Czy działa na telefonie?', 'Tak, w przeglądarce, bez instalowania aplikacji. Postępy zapisują się na urządzeniu, na którym rozwiązujesz quiz.'],
          ['Jak dostanę dostęp po zakupie?', 'Płacisz BLIK-iem, a w wiadomości zwrotnej dostajesz hasło do pełnej wersji. Wpisujesz je raz na tej stronie i wszystkie działy są otwarte.'],
          ['Czy mogę płacić miesięcznie?', 'Tak. Zamiast 49 zł jednorazowo do matury możesz wybrać 19 zł za miesiąc. Płacisz BLIK-iem co miesiąc i dostajesz aktualne hasło; jak przestajesz płacić, dostęp wygasa po opłaconym miesiącu.'],
          ['Czy wszystkie działy są już gotowe?', `Obecnie gotowych jest ${available.length} z ${sections.length} działów (${totalQuestions} pytań). Kolejne dokładamy w cenie pełnego dostępu, więc nie płacisz drugi raz.`],
          ['Czy gwarantujecie wynik na maturze?', 'Nie obiecujemy wyniku — żaden quiz tego uczciwie nie zrobi. Dajemy pytania w stylu maturalnym, wyjaśnienia i powtórki błędów, żebyś systematycznie domykał braki.'],
        ].map(([question, answer]) => <details key={question} className="rounded-2xl border border-line bg-surface p-5 shadow-card">
          <summary className="font-display text-lg leading-tight font-semibold">{question}</summary>
          <p className="mt-2 text-sm leading-6 text-muted">{answer}</p>
        </details>)}
      </div>
    </section>
  </div>
}
