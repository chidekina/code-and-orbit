import { useState, useEffect, useRef } from 'react'
import { CheckCircle2, XCircle, Loader2, Zap, PartyPopper } from 'lucide-react'
import type { MissionTest } from '../types/mission'

function stripTS(code: string): string {
  return code
    .split('\n')
    .filter(line => !/^\s*abstract\s+\w+.*;\s*$/.test(line))
    .filter(line => line.includes('constructor') || !/^\s*(private|public|protected|readonly)\s+\w+(\??)\s*:\s*\w/.test(line))
    .filter(line => line.includes('constructor') || !/^\s*\w+(\??)\s*:\s*(string|number|boolean|void|any|never|unknown)\s*[;=]/.test(line))
    .join('\n')
    .replace(/\babstract\s+/g, '')
    .replace(/\b(private|public|protected|readonly)\s+(?=\w)/g, '')
    .replace(/\bdeclare\s+/g, '')
    .replace(/\binterface\s+\w+(\s+extends\s+[\w,\s]+)?\s*\{[^}]*\}/gs, '')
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
