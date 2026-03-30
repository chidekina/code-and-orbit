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
