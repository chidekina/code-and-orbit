import { CheckCircle2, Circle } from 'lucide-react'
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
