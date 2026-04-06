import { useState, useCallback } from 'react'
import { Menu, ChevronLeft, ChevronRight } from 'lucide-react'
import StarMap from './components/StarMap'
import MissionView from './components/MissionView'
import { missions } from './data/missions'

export default function App() {
  const [currentId, setCurrentId] = useState(missions[0].id)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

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
      <div className={`hidden md:flex shrink-0 relative transition-all duration-300 ${sidebarCollapsed ? 'w-12' : 'w-64'}`}>
        <div className={`w-full overflow-hidden ${sidebarCollapsed ? 'opacity-0 pointer-events-none' : 'opacity-100'} transition-opacity duration-200`}>
          <StarMap currentId={currentId} onSelect={handleSelect} />
        </div>
        <button
          onClick={() => setSidebarCollapsed(v => !v)}
          className="absolute -right-3 top-6 z-10 w-6 h-6 rounded-full bg-panel border border-border flex items-center justify-center text-text-dim hover:text-cyan hover:border-cyan/50 transition-colors"
          title={sidebarCollapsed ? 'Expandir menu' : 'Minimizar menu'}
        >
          {sidebarCollapsed
            ? <ChevronRight className="w-3 h-3" />
            : <ChevronLeft className="w-3 h-3" />}
        </button>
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
