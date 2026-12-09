import { sections } from './data/sections'

export type Preferences = { errors: string[]; solved: string[]; random: boolean; dark: boolean }

const storageKey = 'zielnik-maturzysty'
const knownIds = new Set(sections.flatMap(section => section.questions.map(question => question.id)))

function idList(value: unknown): string[] {
  return Array.isArray(value) ? [...new Set<string>(value.filter((id): id is string => typeof id === 'string' && knownIds.has(id)))] : []
}

export function loadPreferences(): Preferences {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    return { errors: idList(stored?.errors), solved: idList(stored?.solved), random: stored?.random === true, dark: stored?.dark === true }
  } catch {
    return { errors: [], solved: [], random: false, dark: false }
  }
}

export function savePreferences(preferences: Preferences) {
  try { localStorage.setItem(storageKey, JSON.stringify(preferences)) } catch { /* Quiz works without local storage. */ }
}
