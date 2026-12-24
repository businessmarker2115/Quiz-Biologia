import { useState, type FormEvent, type ReactNode } from 'react'
import Icon from './Icon'

const PASSWORD_HASH = 'bf560ac0368a01c44f17ea0418ed74e2256cf002cd186b20531775cf679ff555'

async function sha256(text: string) {
  const bytes = new TextEncoder().encode(text)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('')
}

export const UNLOCK_KEY = 'zielnik-maturzysty-unlocked'

export function isUnlocked() {
  try { return sessionStorage.getItem(UNLOCK_KEY) === '1' } catch { return false }
}

export default function PasswordGate({ children, onUnlock }: { children: ReactNode; onUnlock?: () => void }) {
  const [unlocked, setUnlocked] = useState(isUnlocked)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!password || checking) return
    setChecking(true)
    setError('')
    try {
      if (await sha256(password.trim()) === PASSWORD_HASH) {
        try { sessionStorage.setItem(UNLOCK_KEY, '1') } catch { /* gate still works for this view */ }
        setUnlocked(true)
        onUnlock?.()
      } else {
        setError('Nieprawidłowe hasło. Spróbuj ponownie.')
        setPassword('')
      }
    } catch {
      setError('Ta przeglądarka nie obsługuje sprawdzania hasła. Otwórz stronę przez https.')
    }
    setChecking(false)
  }

  if (unlocked) return <>{children}</>

  return <>
    <div aria-hidden="true" inert className="pointer-events-none h-screen scale-105 overflow-hidden blur-[14px] select-none">{children}</div>
    <div className="fixed inset-0 grid place-items-center bg-canvas/55 p-4 backdrop-blur-[2px]">
      <form role="dialog" aria-modal="true" aria-labelledby="gate-title" onSubmit={submit} className="screen-enter w-full max-w-sm rounded-[1.65rem] border border-line bg-surface p-6 shadow-card sm:p-8">
        <span className="grid size-11 place-items-center rounded-xl bg-[#23583c] text-[#e2efa6]"><Icon name="leaf" className="size-6"/></span>
        <h1 id="gate-title" className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight">Zielnik Maturzysty</h1>
        <p className="mt-1.5 text-sm leading-6 text-muted">Wpisz hasło z wiadomości po zakupie, aby odblokować pełną wersję. Dział I Chemizm życia jest darmowy na stronie głównej.</p>
        <label htmlFor="gate-password" className="mt-5 block text-sm font-bold">Hasło</label>
        <input
          id="gate-password"
          type="password"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={password}
          onChange={event => setPassword(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'gate-error' : undefined}
          className="mt-1.5 min-h-12 w-full rounded-xl border border-line bg-canvas px-4 text-base text-ink"
        />
        <p id="gate-error" role="alert" className="mt-2 min-h-5 text-sm font-semibold text-bad">{error}</p>
        <button type="submit" disabled={!password || checking} className="button button-primary mt-2 w-full">Odblokuj quiz</button>
      </form>
    </div>
  </>
}