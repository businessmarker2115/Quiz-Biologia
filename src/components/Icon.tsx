import type { ReactNode } from 'react'

const drawings = {
  leaf: <><path d="M20 4c-7-.5-13 2-13 8a5 5 0 0 0 5 5c6 0 8.5-6 8-13Z"/><path d="M4 20c2.5-5 6.2-8.3 11-11M8 15v-4m3 1 4 1"/></>,
  moon: <path d="M20.5 14.1A8.5 8.5 0 0 1 9.9 3.5 8.5 8.5 0 1 0 20.5 14.1Z"/>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14"/><path d="M6 9h3m-3 4h3m6-4h3m-3 4h3"/></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/></>,
  play: <path d="m9 5 11 7-11 7V5Z"/>,
  repeat: <><path d="M3 10a9 9 0 1 1 1.9 8M3 4v6h6"/></>,
  arrow: <path d="M3 12h17m-6-6 6 6-6 6"/>,
  back: <path d="M21 12H4m6-6-6 6 6 6"/>,
  shuffle: <><path d="M3 6h3c4 0 5 12 11 12h4m-4-4 4 4-4 4M3 18h3c2 0 3-2 4-4m4-5c1-2 2-3 4-3h3m-4-4 4 4-4 4"/></>,
  trash: <><path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  bulb: <><path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0c-.8.6-1 1.3-1 2H9c0-.7-.2-1.4-1-2Z"/></>,
  seed: <><path d="M12 21v-9"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6Z"/><path d="M12 14c0-3 2.5-5 6-5 0 3-2.5 5-6 5Z"/></>,
  dna: <><path d="M8 3c0 4.5 8 4.5 8 9s-8 4.5-8 9"/><path d="M16 3c0 4.5-8 4.5-8 9s8 4.5 8 9"/><path d="M9.6 6.4h4.8m-4.8 11.2h4.8"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.4 3.2 3.4 14.8 0 18M12 3c-3.4 3.2-3.4 14.8 0 18"/></>,
  cell: <><circle cx="12" cy="12" r="9"/><circle cx="10" cy="11" r="3"/><path d="M16 15.5h.01M15.5 8h.01"/></>,
  heart: <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.6A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11Z"/>,
  lock: <><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></>,
  flask: <><path d="M9 3h6M10 3v6L5 19a1.5 1.5 0 0 0 1.3 2.2h11.4A1.5 1.5 0 0 0 19 19l-5-10V3"/><path d="M7.5 15h9"/></>,
  bolt: <path d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z"/>,
  split: <><ellipse cx="12" cy="12" rx="9" ry="6"/><path d="M12 6v12"/></>,
  tree: <path d="M12 21v-6m0 0L6 9V4m6 11 6-6V4M12 15V9"/>,
  bacteria: <><rect x="3" y="8" width="13" height="8" rx="4"/><path d="M16 12c1.8 0 2.2 2 4 2 .8 0 1.2-.4 1.5-.8M8 12h.01M11 12h.01"/></>,
  mushroom: <><path d="M3.5 12a8.5 7 0 0 1 17 0Z"/><path d="M9.5 12v5.5a2.5 2.5 0 0 0 5 0V12"/></>,
  protist: <><path d="M12 4c3 0 4 2 6 3s3 3 1 6-1 6-5 7-6-1-8-4-1-5 1-7 2-5 5-5Z"/><circle cx="12" cy="12" r="2"/></>,
  paw: <><circle cx="7" cy="10" r="1.8"/><circle cx="10.5" cy="6" r="1.8"/><circle cx="15" cy="6" r="1.8"/><circle cx="18.5" cy="10" r="1.8"/><path d="M12.7 12c-3 0-6 3.5-5.2 6 .6 1.8 2.5 1.7 3.4 1.2.9-.5 1.7-.5 2.6 0 .9.5 2.8.6 3.4-1.2.8-2.5-1.2-6-4.2-6Z"/></>,
  virus: <><circle cx="12" cy="12" r="5"/><path d="M12 7V3m0 18v-4M7 12H3m18 0h-4M8.5 8.5l-3-3m13 13-3-3m0-7 3-3m-13 13 3-3"/></>,
  punnett: <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 12h18M12 3v18"/></>,
  scissors: <><circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5 20 17M8 16.5 20 7"/></>,
  evolution: <><path d="M3 21h5v-5h5v-5h5V6"/><path d="m15 6 3-3 3 3"/></>,
} satisfies Record<string, ReactNode>

export type IconName = keyof typeof drawings

export default function Icon({ name, className = 'size-5' }: { name: IconName; className?: string }) {
  return <svg aria-hidden="true" className={`${className} shrink-0`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{drawings[name]}</svg>
}
