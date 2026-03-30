# Code & Orbit Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a gamified coding platform where developers review and refactor AI-generated code to build foundational skills for XP methodology.

**Architecture:** React + Vite + TypeScript SPA with a Monaco-based code editor, a sandboxed test runner, and localStorage for progress. Missions are static data files; no backend. Components are adapted from Code & Dragons where applicable.

**Tech Stack:** React 19, Vite, TypeScript, Tailwind v4, Monaco Editor (`@monaco-editor/react`), lucide-react, react-markdown + remark-gfm

---

### Task 1: Scaffold the project

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`

**Step 1: Scaffold with Vite**

```bash
cd /home/hidekina/projetos/aethos-ideas/code-and-orbit
bun create vite . --template react-ts
```

**Step 2: Install dependencies**

```bash
bun add @monaco-editor/react react-markdown remark-gfm lucide-react
bun add -D tailwindcss @tailwindcss/vite @tailwindcss/typography
```

**Step 3: Configure Tailwind v4 in `vite.config.ts`**

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

**Step 4: Replace `src/index.css` with theme**

```css
@import "tailwindcss";
@import "@tailwindcss/typography";

@theme {
  --color-void: #0a0d14;
  --color-panel: #0f1320;
  --color-border: #1e2a40;
  --color-cyan: #00e5ff;
  --color-cyan-dim: #00b8cc;
  --color-text: #c8d8e8;
  --color-text-dim: #7a8fa8;
  --font-mono: 'JetBrains Mono', 'Fira Code', monospace;
}

html, body, #root {
  height: 100%;
  background: var(--color-void);
  color: var(--color-text);
  font-family: var(--font-mono);
}
```

**Step 5: Commit**

```bash
git add .
git commit -m "feat: scaffold Code & Orbit with Vite + React + Tailwind v4"
```

---

### Task 2: Define mission types

**Files:**
- Create: `src/types/mission.ts`

**Step 1: Write the types**

```ts
export interface MissionTest {
  name: string
  fn: (exports: Record<string, unknown>) => void
}

export interface Mission {
  id: string
  module: number
  type: 'review' | 'refactor' | 'implement'
  title: string
  system: string
  narrative: string   // markdown — NEXUS story context
  briefing: string    // markdown — what the dev must do
  starterCode: string
  starterCodeTS: string
  tests: MissionTest[]
}
```

**Step 2: Commit**

```bash
git add src/types/mission.ts
git commit -m "feat(types): add Mission and MissionTest interfaces"
```

---

### Task 3: Write Module 01 missions (Fundamentals — Navigation)

**Files:**
- Create: `src/data/missions/module-01/nav-01.ts` (review — find bug in pure function)
- Create: `src/data/missions/module-01/nav-02.ts` (refactor — improve readability)
- Create: `src/data/missions/module-01/nav-03.ts` (refactor — extract pure functions)

**Step 1: Write `nav-01.ts` (review — off-by-one bug)**

```ts
import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-01',
  module: 1,
  type: 'review',
  title: 'Rota Corrompida',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Sistema de navegação inicializado. Calculei a rota para Kepler-442b.
Porém, os sensores indicam desvio de 0.3 UA. Revisei meu código mas não encontrei o problema.
Engenheiro, preciso de um segundo par de olhos.
  `,
  briefing: `
**Missão:** Encontre e corrija o bug no cálculo de distância.

A função \`calculateDistance\` retorna valores incorretos. Há exatamente **1 bug** no código abaixo.
Corrija-o para que os testes passem.
  `,
  starterCode: `
// NEXUS Navigation Module v1.2
// BUG REPORT: calculateDistance retorna valores errados

function calculateDistance(points) {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}

export { calculateDistance }
  `,
  starterCodeTS: `
// NEXUS Navigation Module v1.2
// BUG REPORT: calculateDistance retorna valores errados

interface Point { x: number; y: number }

function calculateDistance(points: Point[]): number {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}

export { calculateDistance }
  `,
  tests: [
    {
      name: 'Distância entre 2 pontos',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 0, y: 0 }, { x: 3, y: 4 }])
        if (Math.abs(result - 5) > 0.001) throw new Error(`Esperado 5, recebido ${result}`)
      }
    },
    {
      name: 'Distância entre 3 pontos',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 0, y: 0 }, { x: 3, y: 4 }, { x: 6, y: 8 }])
        if (Math.abs(result - 10) > 0.001) throw new Error(`Esperado 10, recebido ${result}`)
      }
    },
    {
      name: 'Ponto único retorna 0',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 5, y: 5 }])
        if (result !== 0) throw new Error(`Esperado 0, recebido ${result}`)
      }
    }
  ]
}

export default mission
```

**Step 2: Write `nav-02.ts` (refactor — poor naming/readability)**

```ts
import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-02',
  module: 1,
  type: 'refactor',
  title: 'Código Ilegível',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Engenheiro, otimizei o conversor de coordenadas para máxima eficiência de tokens.
Meu benchmark mostra que o código é 0.001ms mais rápido assim.
Os testes passam, mas você parece... incomodado?
  `,
  briefing: `
**Missão:** Refatore o código abaixo para torná-lo legível.

O código funciona (testes passam), mas os nomes são incompreensíveis. Renomeie variáveis e funções
para que qualquer engenheiro entenda sem documentação. Os testes devem continuar passando.
  `,
  starterCode: `
function c(d) {
  const r = d * (Math.PI / 180);
  return r;
}

function cv(o) {
  const x = Math.cos(c(o.lt)) * Math.cos(c(o.lg));
  const y = Math.cos(c(o.lt)) * Math.sin(c(o.lg));
  const z = Math.sin(c(o.lt));
  return { x, y, z };
}

export { c, cv }
  `,
  starterCodeTS: `
interface GeoCoord { lt: number; lg: number }
interface Vector3D { x: number; y: number; z: number }

function c(d: number): number {
  const r = d * (Math.PI / 180);
  return r;
}

function cv(o: GeoCoord): Vector3D {
  const x = Math.cos(c(o.lt)) * Math.cos(c(o.lg));
  const y = Math.cos(c(o.lt)) * Math.sin(c(o.lg));
  const z = Math.sin(c(o.lt));
  return { x, y, z };
}

export { c, cv }
  `,
  tests: [
    {
      name: 'Conversão de graus para radianos',
      fn: (exports: any) => {
        const toRad = exports.c || exports.toRadians || exports.degToRad || exports.degreesToRadians
        if (!toRad) throw new Error('Exporte a função de conversão de graus para radianos')
        const result = toRad(180)
        if (Math.abs(result - Math.PI) > 0.001) throw new Error(`Esperado ${Math.PI}, recebido ${result}`)
      }
    },
    {
      name: 'Conversão de coordenadas geográficas para vetor 3D',
      fn: (exports: any) => {
        const convert = exports.cv || exports.toVector || exports.coordToVector || exports.geoToVector
        if (!convert) throw new Error('Exporte a função de conversão de coordenadas')
        const result = convert({ lt: 0, lg: 0 })
        if (!result || typeof result.x !== 'number') throw new Error('Retorne objeto com x, y, z numéricos')
        if (Math.abs(result.x - 1) > 0.001) throw new Error(`Esperado x=1, recebido x=${result.x}`)
      }
    }
  ]
}

export default mission
```

**Step 3: Write `nav-03.ts` (refactor — extract pure functions)**

```ts
import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-03',
  module: 1,
  type: 'refactor',
  title: 'Função Monstruosa',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Para máxima eficiência, concentrei toda a lógica de rota em uma única função.
Menos chamadas de função = menos overhead. Engenharia pura.
Por que você está balançando a cabeça?
  `,
  briefing: `
**Missão:** Quebre a função monolítica em funções puras menores.

A função \`planRoute\` faz três coisas: valida entrada, calcula waypoints e formata a saída.
Extraia cada responsabilidade em sua própria função pura. Os testes verificarão que
as funções \`validateInput\`, \`calculateWaypoints\` e \`formatRoute\` existem e funcionam separadamente.
  `,
  starterCode: `
function planRoute(origin, destination, stops) {
  // validação
  if (!origin || !destination) throw new Error('Origem e destino obrigatórios');
  if (!Array.isArray(stops)) throw new Error('Stops deve ser um array');

  // cálculo de waypoints
  const allPoints = [origin, ...stops, destination];
  const waypoints = allPoints.map((p, i) => ({ ...p, order: i }));

  // formatação
  return {
    from: origin.name,
    to: destination.name,
    waypoints,
    totalStops: stops.length
  };
}

export { planRoute }
  `,
  starterCodeTS: `
interface NavPoint { name: string; x: number; y: number }
interface Waypoint extends NavPoint { order: number }
interface Route { from: string; to: string; waypoints: Waypoint[]; totalStops: number }

function planRoute(origin: NavPoint, destination: NavPoint, stops: NavPoint[]): Route {
  if (!origin || !destination) throw new Error('Origem e destino obrigatórios');
  if (!Array.isArray(stops)) throw new Error('Stops deve ser um array');

  const allPoints = [origin, ...stops, destination];
  const waypoints = allPoints.map((p, i) => ({ ...p, order: i }));

  return {
    from: origin.name,
    to: destination.name,
    waypoints,
    totalStops: stops.length
  };
}

export { planRoute }
  `,
  tests: [
    {
      name: 'validateInput existe e lança erro com entrada inválida',
      fn: (exports: any) => {
        if (typeof exports.validateInput !== 'function') throw new Error('Exporte a função validateInput')
        try {
          exports.validateInput(null, null, [])
          throw new Error('Deveria lançar erro com origem nula')
        } catch (e: any) {
          if (e.message === 'Deveria lançar erro com origem nula') throw e
        }
      }
    },
    {
      name: 'calculateWaypoints existe e retorna array ordenado',
      fn: (exports: any) => {
        if (typeof exports.calculateWaypoints !== 'function') throw new Error('Exporte a função calculateWaypoints')
        const origin = { name: 'A', x: 0, y: 0 }
        const dest = { name: 'B', x: 1, y: 1 }
        const result = exports.calculateWaypoints(origin, dest, [])
        if (!Array.isArray(result)) throw new Error('calculateWaypoints deve retornar um array')
        if (result.length !== 2) throw new Error(`Esperado 2 waypoints, recebido ${result.length}`)
      }
    },
    {
      name: 'formatRoute existe e retorna objeto com from/to',
      fn: (exports: any) => {
        if (typeof exports.formatRoute !== 'function') throw new Error('Exporte a função formatRoute')
        const waypoints = [{ name: 'Terra', x: 0, y: 0, order: 0 }, { name: 'Marte', x: 1, y: 1, order: 1 }]
        const result = exports.formatRoute('Terra', 'Marte', waypoints, 0)
        if (!result.from || !result.to) throw new Error('formatRoute deve retornar objeto com from e to')
      }
    }
  ]
}

export default mission
```

**Step 4: Create `src/data/missions/index.ts`**

```ts
import nav01 from './module-01/nav-01'
import nav02 from './module-01/nav-02'
import nav03 from './module-01/nav-03'
import type { Mission } from '../../types/mission'

export const missions: Mission[] = [
  nav01,
  nav02,
  nav03,
]
```

**Step 5: Commit**

```bash
git add src/data/ src/types/
git commit -m "feat(missions): add Module 01 — Fundamentals (3 missions)"
```

---

### Task 4: Progress store

**Files:**
- Create: `src/store/progress.ts`

**Step 1: Write the store**

```ts
const KEY = 'orbit-progress'

interface ProgressState {
  completed: string[]        // mission ids
  code: Record<string, string>   // missionId+lang -> code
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
```

**Step 2: Commit**

```bash
git add src/store/progress.ts
git commit -m "feat(store): add localStorage progress store"
```

---

### Task 5: TestRunner component

**Files:**
- Create: `src/components/TestRunner.tsx`

Adapted from Code & Dragons. Supports the same sandbox + stripTS + stripESM approach.

**Step 1: Write `src/components/TestRunner.tsx`**

```tsx
import { useState, useEffect, useRef } from 'react'
import { CheckCircle2, XCircle, Loader2, Zap, PartyPopper } from 'lucide-react'
import type { MissionTest } from '../types/mission'

function stripTS(code: string): string {
  return code
    .split('\n')
    .filter(line => !/^\s*abstract\s+\w+.*;\s*$/.test(line))
    .filter(line => !/^\s*(private|public|protected|readonly)\s+\w+(\??)\s*:\s*\w/.test(line))
    .filter(line => !/^\s*\w+(\??)\s*:\s*(string|number|boolean|void|any|never|unknown)\s*[;=]/.test(line))
    .join('\n')
    .replace(/\babstract\s+/g, '')
    .replace(/\b(private|public|protected|readonly)\s+(?=\w)/g, '')
    .replace(/\bdeclare\s+/g, '')
    .replace(/\binterface\s+\w+\s*\{[^}]*\}/gs, '')
    .replace(/\)\s*:\s*\w+(\[\])?\s*(?=[{;,])/g, ') ')
    .replace(/(\w+)\s*\??\s*:\s*[\w<>\[\]|& ]+(?=[,)])/g, '$1')
    .replace(/:\s*(string|number|boolean|void|object|any|never|unknown)(\[\])?\b/g, '')
    .replace(/<[A-Z]\w*>/g, '')
}

function stripESM(code: string): string {
  return code
    .replace(/\bexport\s+(default\s+)?(?=class|function|const|let|var)/g, '')
    .replace(/export\s*\{[^}]*\}\s*;?/g, (match) => {
      const names = [...match.matchAll(/\b(\w+)\b/g)]
        .map(m => m[1])
        .filter(n => n !== 'export')
      return names.map(n => `exports.${n} = ${n};`).join('\n')
    })
    .replace(/\bexport\s+default\s+(\w+)\s*;?/g, 'exports.default = $1;')
}

async function runTests(code: string, tests: MissionTest[], language: string) {
  const runnable = language === 'typescript' ? stripTS(code) : code
  const prepared = stripESM(runnable)
  return tests.map(test => {
    try {
      const exports: Record<string, unknown> = {}
      const fn = new Function(
        'exports', 'window', 'document', 'globalThis', 'self',
        'location', 'history', 'navigator', 'alert', 'confirm', 'prompt',
        prepared
      )
      fn(exports, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined)
      test.fn(exports)
      return { name: test.name, passed: true, error: null }
    } catch (err: any) {
      return { name: test.name, passed: false, error: err.message }
    }
  })
}

interface Props {
  code: string
  tests: MissionTest[]
  language: string
  onAllPassed?: () => void
}

export default function TestRunner({ code, tests, language = 'javascript', onAllPassed }: Props) {
  const [results, setResults] = useState<Array<{ name: string; passed: boolean; error: string | null }> | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [running, setRunning] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  async function handleRun() {
    if (timerRef.current) clearTimeout(timerRef.current)
    setShowSuccess(false)
    setRunning(true)
    const res = await runTests(code, tests, language)
    setResults(res)
    setRunning(false)
    if (res.every(r => r.passed)) {
      setShowSuccess(true)
      onAllPassed?.()
    }
    timerRef.current = setTimeout(() => { setResults(null); setShowSuccess(false) }, 5000)
  }

  return (
    <div className="flex flex-col gap-3">
      <button
        onClick={handleRun}
        disabled={running}
        className="cursor-pointer disabled:cursor-wait bg-cyan text-void font-bold px-4 py-2 rounded hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        <span className="flex items-center gap-2 justify-center">
          {running
            ? <><Loader2 className="w-4 h-4 animate-spin" /> Analisando...</>
            : <><Zap className="w-4 h-4" /> Executar Diagnóstico</>}
        </span>
      </button>

      {showSuccess && (
        <div className="bg-emerald-950 border border-emerald-700 rounded p-3 text-emerald-300 font-bold text-sm flex items-center gap-2">
          <PartyPopper className="w-4 h-4 shrink-0" />
          Sistema estabilizado. Missão concluída.
        </div>
      )}

      {results && (
        <ul className="flex flex-col gap-2">
          {results.map(r => (
            <li key={r.name} className={`p-2 rounded text-sm ${r.passed ? 'bg-emerald-950 text-emerald-300' : 'bg-red-950 text-red-300'}`}>
              {r.passed
                ? <CheckCircle2 className="w-4 h-4 inline-block me-1.5" />
                : <XCircle className="w-4 h-4 inline-block me-1.5" />}
              {r.name}
              {r.error && <p className="mt-1 font-mono text-xs opacity-80">{r.error}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
```

**Step 2: Commit**

```bash
git add src/components/TestRunner.tsx
git commit -m "feat(components): add TestRunner with sandbox execution"
```

---

### Task 6: CodeEditor component

**Files:**
- Create: `src/components/CodeEditor.tsx`

**Step 1: Write `src/components/CodeEditor.tsx`**

```tsx
import Editor from '@monaco-editor/react'

interface Props {
  code: string
  language: 'javascript' | 'typescript'
  onChange: (value: string) => void
}

export default function CodeEditor({ code, language, onChange }: Props) {
  return (
    <Editor
      height="100%"
      language={language}
      value={code}
      onChange={v => onChange(v ?? '')}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        tabSize: 2,
        wordWrap: 'on',
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        padding: { top: 12 },
      }}
    />
  )
}
```

**Step 2: Commit**

```bash
git add src/components/CodeEditor.tsx
git commit -m "feat(components): add Monaco CodeEditor wrapper"
```

---

### Task 7: StarMap sidebar component

**Files:**
- Create: `src/components/StarMap.tsx`

**Step 1: Write `src/components/StarMap.tsx`**

```tsx
import { CheckCircle2, Circle, Lock } from 'lucide-react'
import { missions } from '../data/missions'
import { isCompleted } from '../store/progress'

const MODULE_NAMES: Record<number, string> = {
  1: 'Navegação',
  2: 'Suporte de Vida',
  3: 'Diagnóstico',
  4: 'Reatores',
  5: 'Comunicação',
  6: 'Computador Central',
  7: 'Missão Final',
}

interface Props {
  currentId: string
  onSelect: (id: string) => void
}

export default function StarMap({ currentId, onSelect }: Props) {
  const byModule = missions.reduce<Record<number, typeof missions>>((acc, m) => {
    acc[m.module] = acc[m.module] ?? []
    acc[m.module].push(m)
    return acc
  }, {})

  const completedCount = missions.filter(m => isCompleted(m.id)).length
  const xp = completedCount * 100

  return (
    <aside className="flex flex-col h-full bg-panel border-r border-border overflow-y-auto">
      <div className="p-4 border-b border-border">
        <p className="text-xs text-text-dim uppercase tracking-widest mb-1">ARIA-7</p>
        <h1 className="text-cyan font-bold text-lg leading-tight">Code & Orbit</h1>
        <p className="text-xs text-text-dim mt-2">{xp} XP — {completedCount}/{missions.length} missões</p>
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-4">
        {Object.entries(byModule).map(([mod, mList]) => (
          <div key={mod}>
            <p className="text-xs text-text-dim uppercase tracking-widest px-2 mb-1">
              MOD {mod.padStart(2, '0')} — {MODULE_NAMES[Number(mod)] ?? ''}
            </p>
            {mList.map(m => {
              const done = isCompleted(m.id)
              const active = m.id === currentId
              return (
                <button
                  key={m.id}
                  onClick={() => onSelect(m.id)}
                  className={`w-full text-left px-3 py-2 rounded text-sm flex items-center gap-2 transition-colors
                    ${active ? 'bg-cyan/10 text-cyan border border-cyan/30' : 'hover:bg-border text-text'}
                    ${done ? 'opacity-70' : ''}
                  `}
                >
                  {done
                    ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    : active
                      ? <Circle className="w-4 h-4 text-cyan shrink-0" />
                      : <Circle className="w-4 h-4 text-text-dim shrink-0" />}
                  <span className="truncate">{m.title}</span>
                  <span className={`ml-auto text-xs shrink-0 ${
                    m.type === 'review' ? 'text-amber-400' :
                    m.type === 'refactor' ? 'text-purple-400' : 'text-cyan'
                  }`}>
                    {m.type}
                  </span>
                </button>
              )
            })}
          </div>
        ))}
      </nav>
    </aside>
  )
}
```

**Step 2: Commit**

```bash
git add src/components/StarMap.tsx
git commit -m "feat(components): add StarMap sidebar with module/mission navigation"
```

---

### Task 8: MissionView component

**Files:**
- Create: `src/components/MissionView.tsx`

**Step 1: Write `src/components/MissionView.tsx`**

```tsx
import { useState, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Shield, Cpu } from 'lucide-react'
import CodeEditor from './CodeEditor'
import TestRunner from './TestRunner'
import type { Mission } from '../types/mission'
import { saveCode, loadCode, markCompleted, getLanguage, setLanguage } from '../store/progress'

interface Props {
  mission: Mission
  onComplete: () => void
}

export default function MissionView({ mission, onComplete }: Props) {
  const [language, setLang] = useState<'javascript' | 'typescript'>(getLanguage())
  const [code, setCode] = useState(() =>
    loadCode(mission.id, language) ??
    (language === 'typescript' ? mission.starterCodeTS : mission.starterCode)
  )

  useEffect(() => {
    setCode(
      loadCode(mission.id, language) ??
      (language === 'typescript' ? mission.starterCodeTS : mission.starterCode)
    )
  }, [mission.id, language])

  function handleCodeChange(val: string) {
    setCode(val)
    saveCode(mission.id, language, val)
  }

  function handleLanguageChange(lang: 'javascript' | 'typescript') {
    setLang(lang)
    setLanguage(lang)
  }

  function handleAllPassed() {
    markCompleted(mission.id)
    onComplete()
  }

  const typeBadge = {
    review: { label: 'CODE REVIEW', color: 'text-amber-400 border-amber-400/30 bg-amber-400/10' },
    refactor: { label: 'REFACTOR', color: 'text-purple-400 border-purple-400/30 bg-purple-400/10' },
    implement: { label: 'IMPLEMENT', color: 'text-cyan border-cyan/30 bg-cyan/10' },
  }[mission.type]

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-3 border-b border-border bg-panel">
        <Cpu className="w-4 h-4 text-cyan shrink-0" />
        <span className="text-text-dim text-sm">{mission.system}</span>
        <span className="text-border mx-1">›</span>
        <span className="font-bold text-text">{mission.title}</span>
        <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded border ${typeBadge.color}`}>
          {typeBadge.label}
        </span>
      </header>

      {/* Body: split narrative + editor */}
      <div className="flex flex-1 overflow-hidden flex-col md:flex-row">
        {/* Left: narrative + briefing + test runner */}
        <div className="w-full md:w-2/5 flex flex-col border-b md:border-b-0 md:border-r border-border overflow-y-auto">
          {/* Narrative */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-4 h-4 text-cyan" />
              <span className="text-xs text-cyan font-bold uppercase tracking-widest">NEXUS</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-text-dim">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{mission.narrative}</ReactMarkdown>
            </div>
          </div>

          {/* Briefing */}
          <div className="p-4 border-b border-border">
            <p className="text-xs text-text-dim uppercase tracking-widest mb-2">Missão</p>
            <div className="prose prose-invert prose-sm max-w-none">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{mission.briefing}</ReactMarkdown>
            </div>
          </div>

          {/* Test runner */}
          <div className="p-4">
            <TestRunner
              code={code}
              tests={mission.tests}
              language={language}
              onAllPassed={handleAllPassed}
            />
          </div>
        </div>

        {/* Right: code editor */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Language toggle */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border bg-panel">
            <span className="text-xs text-text-dim mr-2">Linguagem:</span>
            {(['javascript', 'typescript'] as const).map(lang => (
              <button
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                className={`text-xs px-3 py-1 rounded border transition-colors ${
                  language === lang
                    ? 'bg-cyan/10 text-cyan border-cyan/30'
                    : 'text-text-dim border-border hover:border-cyan/20'
                }`}
              >
                {lang === 'javascript' ? 'JS' : 'TS'}
              </button>
            ))}
          </div>
          <div className="flex-1">
            <CodeEditor code={code} language={language} onChange={handleCodeChange} />
          </div>
        </div>
      </div>
    </div>
  )
}
```

**Step 2: Commit**

```bash
git add src/components/MissionView.tsx
git commit -m "feat(components): add MissionView with split narrative/editor layout"
```

---

### Task 9: App.tsx — wire everything together

**Files:**
- Modify: `src/App.tsx`

**Step 1: Write `src/App.tsx`**

```tsx
import { useState, useCallback } from 'react'
import { Menu, X } from 'lucide-react'
import StarMap from './components/StarMap'
import MissionView from './components/MissionView'
import { missions } from './data/missions'

export default function App() {
  const [currentId, setCurrentId] = useState(missions[0].id)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const mission = missions.find(m => m.id === currentId) ?? missions[0]

  const handleSelect = useCallback((id: string) => {
    setCurrentId(id)
    setSidebarOpen(false)
  }, [])

  const handleComplete = useCallback(() => {
    const idx = missions.findIndex(m => m.id === currentId)
    if (idx < missions.length - 1) {
      setTimeout(() => setCurrentId(missions[idx + 1].id), 1500)
    }
  }, [currentId])

  return (
    <div className="flex h-screen overflow-hidden bg-void">
      {/* Desktop sidebar */}
      <div className="hidden md:flex w-64 shrink-0">
        <StarMap currentId={currentId} onSelect={handleSelect} />
      </div>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div className="w-72 shrink-0">
            <StarMap currentId={currentId} onSelect={handleSelect} />
          </div>
          <div className="flex-1 bg-black/60" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile top bar */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-panel md:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-text-dim hover:text-cyan">
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-cyan font-bold text-sm">Code & Orbit</span>
        </div>

        <div className="flex-1 overflow-hidden">
          <MissionView key={currentId} mission={mission} onComplete={handleComplete} />
        </div>
      </main>
    </div>
  )
}
```

**Step 2: Run dev server and verify it loads**

```bash
bun dev
```

Open `http://localhost:5173`. Verify: sidebar shows Module 01 with 3 missions, clicking a mission loads the editor with starter code, "Executar Diagnóstico" button runs tests.

**Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire App with StarMap + MissionView, mobile drawer"
```

---

### Task 10: Add Module 02 missions (OOP — Life Support)

**Files:**
- Create: `src/data/missions/module-02/life-01.ts` (review — broken encapsulation)
- Create: `src/data/missions/module-02/life-02.ts` (refactor — poor inheritance)
- Create: `src/data/missions/module-02/life-03.ts` (refactor — missing polymorphism)
- Update: `src/data/missions/index.ts`

Write 3 missions following the same pattern as Module 01. Themes:
- `life-01`: Class with all public fields — dev must identify which fields should be private and add getters
- `life-02`: Deep inheritance chain (4 levels) — dev refactors to composition
- `life-03`: Long if/else chain — dev extracts polymorphic classes

Then update `index.ts` to import and export them.

**Step: Commit after writing all 3**

```bash
git add src/data/missions/module-02/ src/data/missions/index.ts
git commit -m "feat(missions): add Module 02 — OOP (3 missions)"
```

---

### Task 11: Final polish and README

**Files:**
- Modify: `index.html` (title + meta)
- Create: `README.md`

**Step 1: Update `index.html`**

```html
<title>Code & Orbit</title>
<meta name="description" content="Review AI-written code. Fix bugs. Refactor. Build your engineering foundation." />
```

**Step 2: Write minimal README**

```md
# Code & Orbit

Gamified coding platform. Review and refactor code written by NEXUS, the ship's AI.

## Stack
React + Vite + TypeScript + Tailwind v4 + Monaco Editor

## Commands
\`\`\`bash
bun dev      # localhost:5173
bun run build
\`\`\`
```

**Step 3: Commit**

```bash
git add index.html README.md
git commit -m "chore: update title and add README"
```

---

## Done

All tasks complete when:
- [ ] `bun dev` loads the app at `localhost:5173`
- [ ] Module 01 (3 missions) and Module 02 (3 missions) are playable
- [ ] JS/TS toggle works and persists
- [ ] Completing a mission auto-advances to the next
- [ ] StarMap shows completion state
- [ ] Mobile drawer works on small screens
