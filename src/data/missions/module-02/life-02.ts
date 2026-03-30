import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'life-02',
  module: 2,
  type: 'refactor',
  title: 'Cadeia de Herança',
  system: 'Suporte de Vida',
  narrative: `
**NEXUS:** Para reutilização máxima de código, modelei o sistema de filtragem com 4 níveis de herança.
\`BaseFilter → AirFilter → AdvancedAirFilter → CabinAirFilter\`
Cada nível adiciona exatamente um método. Elegante, não?
Engenheiro, por que você está gemendo?
  `,
  briefing: `
**Missão:** Substitua a cadeia de herança por composição.

A classe \`CabinAirFilter\` herda de 3 classes apenas para acumular 3 métodos.
Refatore para que \`CabinAirFilter\` seja uma classe simples que recebe os comportamentos por composição ou os implementa diretamente.
Os testes verificam que \`CabinAirFilter\` tem os métodos \`filter\`, \`purify\` e \`monitor\` funcionando — sem exigir herança.
  `,
  starterCode: `
class BaseFilter {
  filter(air) { return air.replace('dust', ''); }
}

class AirFilter extends BaseFilter {
  purify(air) { return air.replace('co2', ''); }
}

class AdvancedAirFilter extends AirFilter {
  monitor() { return { quality: 'good', timestamp: Date.now() }; }
}

class CabinAirFilter extends AdvancedAirFilter {}

export { CabinAirFilter }
  `,
  starterCodeTS: `
class BaseFilter {
  filter(air: string): string { return air.replace('dust', ''); }
}

class AirFilter extends BaseFilter {
  purify(air: string): string { return air.replace('co2', ''); }
}

class AdvancedAirFilter extends AirFilter {
  monitor(): { quality: string; timestamp: number } {
    return { quality: 'good', timestamp: Date.now() };
  }
}

class CabinAirFilter extends AdvancedAirFilter {}

export { CabinAirFilter }
  `,
  tests: [
    {
      name: 'CabinAirFilter.filter() remove poeira',
      fn: ({ CabinAirFilter }: any) => {
        if (!CabinAirFilter) throw new Error('CabinAirFilter não exportado')
        const f = new CabinAirFilter()
        if (typeof f.filter !== 'function') throw new Error('CabinAirFilter deve ter método filter()')
        const result = f.filter('air with dust particles')
        if (result.includes('dust')) throw new Error('filter() deve remover "dust" do ar')
      }
    },
    {
      name: 'CabinAirFilter.purify() remove CO2',
      fn: ({ CabinAirFilter }: any) => {
        const f = new CabinAirFilter()
        if (typeof f.purify !== 'function') throw new Error('CabinAirFilter deve ter método purify()')
        const result = f.purify('air with co2 buildup')
        if (result.includes('co2')) throw new Error('purify() deve remover "co2" do ar')
      }
    },
    {
      name: 'CabinAirFilter.monitor() retorna status de qualidade',
      fn: ({ CabinAirFilter }: any) => {
        const f = new CabinAirFilter()
        if (typeof f.monitor !== 'function') throw new Error('CabinAirFilter deve ter método monitor()')
        const result = f.monitor()
        if (!result || typeof result.quality !== 'string') throw new Error('monitor() deve retornar objeto com propriedade quality')
      }
    }
  ]
}

export default mission
