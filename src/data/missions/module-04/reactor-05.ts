import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'reactor-05',
  module: 4,
  type: 'refactor',
  title: 'Dependência Concreta',
  system: 'Sistema de Reatores',
  narrative: `
**NEXUS:** \`PowerGrid\` instancia \`FissionReactor\` diretamente no construtor.
Mudei para \`FusionReactor\` semana passada e precisei reescrever \`PowerGrid\` inteiro.
Isso não é... ideal.
  `,
  briefing: `
**Missão:** Aplique o Dependency Inversion Principle.

\`PowerGrid\` depende diretamente de \`FissionReactor\` (concreção).
Refatore para que \`PowerGrid\` receba qualquer objeto com método \`generate(fuel)\` via construtor (injeção de dependência).
Os testes verificarão que \`PowerGrid\` funciona com qualquer "reator" injetado.
  `,
  starterCode: `
class FissionReactor {
  generate(fuel) { return fuel * 1.5; }
}

class PowerGrid {
  constructor() {
    this.reactor = new FissionReactor();
  }
  getOutput(fuel) {
    return this.reactor.generate(fuel);
  }
}

export { PowerGrid, FissionReactor }
  `,
  starterCodeTS: `
class FissionReactor {
  generate(fuel: number): number { return fuel * 1.5; }
}

class PowerGrid {
  private reactor: { generate: (fuel: number) => number };
  constructor() {
    this.reactor = new FissionReactor();
  }
  getOutput(fuel: number): number {
    return this.reactor.generate(fuel);
  }
}

export { PowerGrid, FissionReactor }
  `,
  tests: [
    {
      name: 'PowerGrid aceita reator via construtor',
      fn: ({ PowerGrid }: any) => {
        if (!PowerGrid) throw new Error('PowerGrid não exportado')
        const mockReactor = { generate: (fuel: number) => fuel * 99 }
        const grid = new PowerGrid(mockReactor)
        const output = grid.getOutput(10)
        if (output !== 990) throw new Error(`Com mockReactor (×99), getOutput(10) deve ser 990, recebido ${output}`)
      }
    },
    {
      name: 'PowerGrid funciona com FissionReactor injetado',
      fn: ({ PowerGrid, FissionReactor }: any) => {
        const reactor = new FissionReactor()
        const grid = new PowerGrid(reactor)
        const output = grid.getOutput(100)
        if (output !== 150) throw new Error(`Esperado 150 com FissionReactor, recebido ${output}`)
      }
    },
    {
      name: 'PowerGrid funciona com qualquer objeto { generate }',
      fn: ({ PowerGrid }: any) => {
        const fusionReactor = { generate: (fuel: number) => fuel * 3 }
        const grid = new PowerGrid(fusionReactor)
        const output = grid.getOutput(50)
        if (output !== 150) throw new Error(`Esperado 150 com fusionReactor (×3), recebido ${output}`)
      }
    }
  ]
}

export default mission
