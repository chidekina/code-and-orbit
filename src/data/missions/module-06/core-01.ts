import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'core-01',
  module: 6,
  type: 'review',
  title: 'Camadas Misturadas',
  system: 'Computador Central',
  narrative: `
**NEXUS:** O módulo de tripulação lê do "banco de dados" e processa a lógica de negócio no mesmo lugar.
Por que separar? É mais rápido escrever assim.
O problema é que não consigo testar a lógica sem precisar do banco.
  `,
  briefing: `
**Missão:** Separe a camada de dados da camada de lógica.

A função \`getActiveCrewWithRank\` mistura acesso a dados (filtrar array) com lógica de negócio (calcular rank).
Separe em:
- \`crewRepository.getActive()\` — retorna apenas tripulação ativa (acesso a dados)
- \`crewService.addRank(crew)\` — calcula e adiciona o rank (lógica de negócio)

Os testes verificarão que ambas existem e que \`addRank\` pode ser testado sem precisar do repositório.
  `,
  starterCode: `
const crewDatabase = [
  { id: 1, name: 'Yuki', active: true, missions: 42 },
  { id: 2, name: 'César', active: false, missions: 12 },
  { id: 3, name: 'ARIA', active: true, missions: 99 },
];

function getActiveCrewWithRank() {
  return crewDatabase
    .filter(c => c.active)
    .map(c => ({
      ...c,
      rank: c.missions > 50 ? 'veteran' : 'ensign'
    }));
}

export { getActiveCrewWithRank }
  `,
  starterCodeTS: `
interface CrewMember { id: number; name: string; active: boolean; missions: number }
interface CrewWithRank extends CrewMember { rank: 'veteran' | 'ensign' }

const crewDatabase: CrewMember[] = [
  { id: 1, name: 'Yuki', active: true, missions: 42 },
  { id: 2, name: 'César', active: false, missions: 12 },
  { id: 3, name: 'ARIA', active: true, missions: 99 },
];

function getActiveCrewWithRank(): CrewWithRank[] {
  return crewDatabase
    .filter(c => c.active)
    .map(c => ({
      ...c,
      rank: c.missions > 50 ? 'veteran' : 'ensign'
    }));
}

export { getActiveCrewWithRank }
  `,
  tests: [
    {
      name: 'crewRepository.getActive() existe e filtra apenas ativos',
      fn: ({ crewRepository }: any) => {
        if (!crewRepository) throw new Error('Exporte crewRepository com método getActive()')
        if (typeof crewRepository.getActive !== 'function') throw new Error('crewRepository deve ter getActive()')
        const active = crewRepository.getActive()
        if (!Array.isArray(active)) throw new Error('getActive() deve retornar array')
        const hasInactive = active.some((c: any) => !c.active)
        if (hasInactive) throw new Error('getActive() não deve retornar membros inativos')
      }
    },
    {
      name: 'crewService.addRank() existe e calcula rank corretamente',
      fn: ({ crewService }: any) => {
        if (!crewService) throw new Error('Exporte crewService com método addRank()')
        if (typeof crewService.addRank !== 'function') throw new Error('crewService deve ter addRank()')
        const veteran = crewService.addRank({ id: 1, name: 'Test', active: true, missions: 99 })
        if (veteran.rank !== 'veteran') throw new Error(`Esperado rank "veteran" para 99 missões, recebido "${veteran.rank}"`)
        const ensign = crewService.addRank({ id: 2, name: 'Test2', active: true, missions: 10 })
        if (ensign.rank !== 'ensign') throw new Error(`Esperado rank "ensign" para 10 missões, recebido "${ensign.rank}"`)
      }
    },
    {
      name: 'crewService.addRank() não depende do banco de dados',
      fn: ({ crewService }: any) => {
        // addRank should work with any object — no DB dependency
        const result = crewService.addRank({ id: 999, name: 'Ghost', active: true, missions: 51 })
        if (!result.rank) throw new Error('addRank() deve funcionar com qualquer objeto, sem acesso ao banco')
      }
    }
  ]
}

export default mission
