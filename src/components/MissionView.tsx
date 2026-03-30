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
      <div className="flex flex-1 overflow-y-auto md:overflow-hidden flex-col md:flex-row">
        {/* Left: narrative + briefing + test runner */}
        <div className="w-full md:w-2/5 flex flex-col border-b md:border-b-0 md:border-r border-border md:overflow-y-auto">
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
