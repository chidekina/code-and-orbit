const KEY = 'orbit-progress'

interface ProgressState {
  completed: string[]
  code: Record<string, string>
  language: 'javascript' | 'typescript'
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : { completed: [], code: {}, language: 'javascript' }
  } catch {
    return { completed: [], code: {}, language: 'javascript' }
  }
}

function save(state: ProgressState): void {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function isCompleted(id: string): boolean {
  return load().completed.includes(id)
}

export function markCompleted(id: string): void {
  const state = load()
  if (!state.completed.includes(id)) {
    state.completed.push(id)
    save(state)
  }
}

export function saveCode(id: string, lang: string, code: string): void {
  const state = load()
  state.code[`${id}:${lang}`] = code
  save(state)
}

export function loadCode(id: string, lang: string): string | null {
  return load().code[`${id}:${lang}`] ?? null
}

export function getLanguage(): 'javascript' | 'typescript' {
  return load().language
}

export function setLanguage(lang: 'javascript' | 'typescript'): void {
  const state = load()
  state.language = lang
  save(state)
}
