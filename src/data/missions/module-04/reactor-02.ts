import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'reactor-02',
  module: 4,
  type: 'refactor',
  title: 'Fechado para Modificação',
  system: 'Sistema de Reatores',
  narrative: `
**NEXUS:** O calculador de output de energia suporta 3 tipos de reator.
Cada vez que adicionamos um tipo novo, preciso modificar a função central.
Na semana passada introduzi um bug ao adicionar o reator de fusão. Acidente.
  `,
  briefing: `
**Missão:** Aplique o Open/Closed Principle.

A função \`calculateOutput\` tem um switch/case que precisa ser modificado a cada novo tipo.
Refatore para que novos tipos de reator possam ser adicionados **sem modificar** \`calculateOutput\`.
Use um objeto de estratégias ou classes — o que fizer mais sentido.
Os testes verificarão que \`calculateOutput\` aceita qualquer tipo registrado dinamicamente.
  `,
  starterCode: `
function calculateOutput(reactorType, fuelLevel) {
  switch (reactorType) {
    case 'fission': return fuelLevel * 1.5;
    case 'fusion': return fuelLevel * 3.0;
    case 'antimatter': return fuelLevel * 10.0;
    default: throw new Error('Unknown reactor type');
  }
}

export { calculateOutput }
  `,
  starterCodeTS: `
function calculateOutput(reactorType: string, fuelLevel: number): number {
  switch (reactorType) {
    case 'fission': return fuelLevel * 1.5;
    case 'fusion': return fuelLevel * 3.0;
    case 'antimatter': return fuelLevel * 10.0;
    default: throw new Error('Unknown reactor type');
  }
}

export { calculateOutput }
  `,
  tests: [
    {
      name: 'Tipos existentes funcionam',
      fn: ({ calculateOutput }: any) => {
        if (!calculateOutput) throw new Error('calculateOutput não exportado')
        const r = calculateOutput('fission', 100)
        if (r !== 150) throw new Error(`Esperado 150, recebido ${r}`)
      }
    },
    {
      name: 'Novo tipo pode ser registrado sem modificar calculateOutput',
      fn: ({ calculateOutput, registerReactor }: any) => {
        if (typeof registerReactor !== 'function') throw new Error('Exporte registerReactor(type, multiplier) para registrar novos tipos')
        registerReactor('plasma', 5.0)
        const r = calculateOutput('plasma', 100)
        if (r !== 500) throw new Error(`Esperado 500 para plasma com fuelLevel=100, recebido ${r}`)
      }
    },
    {
      name: 'Tipo desconhecido lança erro',
      fn: ({ calculateOutput }: any) => {
        try {
          calculateOutput('unknown', 100)
          throw new Error('Deveria lançar erro para tipo desconhecido')
        } catch (e: any) {
          if (e.message === 'Deveria lançar erro para tipo desconhecido') throw e
        }
      }
    }
  ]
}

export default mission
