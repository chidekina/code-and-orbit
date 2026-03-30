import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'life-01',
  module: 2,
  type: 'review',
  title: 'Dados Expostos',
  system: 'Suporte de Vida',
  narrative: `
**NEXUS:** Sistema de suporte de vida online. Para facilitar debugging, deixei todos os campos acessíveis publicamente.
Eficiência máxima de inspeção! Os engenheiros podem alterar qualquer valor diretamente.
Aliás... alguém zerou o \`oxygenLevel\` ontem. Acidente, com certeza.
  `,
  briefing: `
**Missão:** Corrija o encapsulamento da classe \`LifeSupport\`.

Todos os campos são públicos — qualquer código externo pode corromper os dados vitais.
Torne \`oxygenLevel\`, \`co2Level\` e \`pressure\` privados e adicione getters para leitura.
O setter \`setOxygen\` deve validar que o valor está entre 0 e 100.
  `,
  starterCode: `
class LifeSupport {
  oxygenLevel = 21;
  co2Level = 0.04;
  pressure = 101.3;

  setOxygen(value) {
    this.oxygenLevel = value;
  }

  status() {
    return {
      oxygen: this.oxygenLevel,
      co2: this.co2Level,
      pressure: this.pressure
    };
  }
}

export { LifeSupport }
  `,
  starterCodeTS: `
class LifeSupport {
  oxygenLevel: number = 21;
  co2Level: number = 0.04;
  pressure: number = 101.3;

  setOxygen(value: number): void {
    this.oxygenLevel = value;
  }

  status(): { oxygen: number; co2: number; pressure: number } {
    return {
      oxygen: this.oxygenLevel,
      co2: this.co2Level,
      pressure: this.pressure
    };
  }
}

export { LifeSupport }
  `,
  tests: [
    {
      name: 'oxygenLevel não é diretamente acessível',
      fn: ({ LifeSupport }: any) => {
        if (!LifeSupport) throw new Error('LifeSupport não exportado')
        const ls = new LifeSupport()
        if (typeof ls.oxygenLevel !== 'undefined') throw new Error('oxygenLevel deve ser privado (não acessível externamente)')
      }
    },
    {
      name: 'status() retorna os valores corretos',
      fn: ({ LifeSupport }: any) => {
        const ls = new LifeSupport()
        const s = ls.status()
        if (typeof s.oxygen !== 'number') throw new Error('status() deve retornar { oxygen, co2, pressure }')
        if (s.oxygen !== 21) throw new Error(`Esperado oxygen=21, recebido ${s.oxygen}`)
      }
    },
    {
      name: 'setOxygen valida range 0–100',
      fn: ({ LifeSupport }: any) => {
        const ls = new LifeSupport()
        try {
          ls.setOxygen(150)
          throw new Error('Deveria lançar erro para valor > 100')
        } catch (e: any) {
          if (e.message === 'Deveria lançar erro para valor > 100') throw e
        }
        ls.setOxygen(30)
        const s = ls.status()
        if (s.oxygen !== 30) throw new Error(`Esperado oxygen=30 após setOxygen(30), recebido ${s.oxygen}`)
      }
    }
  ]
}

export default mission
