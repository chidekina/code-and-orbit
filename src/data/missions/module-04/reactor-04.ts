import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'reactor-04',
  module: 4,
  type: 'refactor',
  title: 'Interface Gorda',
  system: 'Sistema de Reatores',
  narrative: `
**NEXUS:** Criei uma interface \`IReactorSystem\` com todos os métodos possíveis de um reator.
Todo reator deve implementar todos os métodos. É simples assim.
O reator solar está reclamando que não sabe o que fazer com \`handleFuelRod()\`.
  `,
  briefing: `
**Missão:** Aplique o Interface Segregation Principle.

A classe \`SolarReactor\` é forçada a implementar \`handleFuelRod\` e \`coolantCheck\` que não se aplicam a ela.
Quebre a "interface" em responsabilidades menores. \`SolarReactor\` só deve ter os métodos relevantes.
Os testes verificarão que \`SolarReactor\` NÃO tem \`handleFuelRod\` nem \`coolantCheck\`.
  `,
  starterCode: `
class SolarReactor {
  generatePower(intensity) {
    return intensity * 0.8;
  }
  handleFuelRod(rod) {
    throw new Error('Solar reactors do not use fuel rods');
  }
  coolantCheck() {
    throw new Error('Solar reactors do not use coolant');
  }
  getStatus() {
    return 'online';
  }
}

export { SolarReactor }
  `,
  starterCodeTS: `
class SolarReactor {
  generatePower(intensity: number): number {
    return intensity * 0.8;
  }
  handleFuelRod(rod: string): void {
    throw new Error('Solar reactors do not use fuel rods');
  }
  coolantCheck(): boolean {
    throw new Error('Solar reactors do not use coolant');
  }
  getStatus(): string {
    return 'online';
  }
}

export { SolarReactor }
  `,
  tests: [
    {
      name: 'SolarReactor.generatePower() funciona',
      fn: ({ SolarReactor }: any) => {
        if (!SolarReactor) throw new Error('SolarReactor não exportado')
        const sr = new SolarReactor()
        if (typeof sr.generatePower !== 'function') throw new Error('SolarReactor deve ter generatePower()')
        const r = sr.generatePower(100)
        if (typeof r !== 'number') throw new Error('generatePower deve retornar número')
      }
    },
    {
      name: 'SolarReactor NÃO tem handleFuelRod',
      fn: ({ SolarReactor }: any) => {
        const sr = new SolarReactor()
        if (typeof sr.handleFuelRod === 'function') throw new Error('SolarReactor NÃO deve ter handleFuelRod (ISP violado)')
      }
    },
    {
      name: 'SolarReactor NÃO tem coolantCheck',
      fn: ({ SolarReactor }: any) => {
        const sr = new SolarReactor()
        if (typeof sr.coolantCheck === 'function') throw new Error('SolarReactor NÃO deve ter coolantCheck (ISP violado)')
      }
    }
  ]
}

export default mission
