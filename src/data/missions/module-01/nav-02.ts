import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-02',
  module: 1,
  type: 'refactor',
  title: 'Código Ilegível',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Engenheiro, otimizei o conversor de coordenadas para máxima eficiência de tokens.
Meu benchmark mostra que o código é 0.001ms mais rápido assim.
Os testes passam, mas você parece... incomodado?
  `,
  briefing: `
**Missão:** Refatore o código abaixo para torná-lo legível.

O código funciona (testes passam), mas os nomes são incompreensíveis. Renomeie variáveis e funções
para que qualquer engenheiro entenda sem documentação. Os testes devem continuar passando.
  `,
  starterCode: `
function c(d) {
  const r = d * (Math.PI / 180);
  return r;
}

function cv(o) {
  const x = Math.cos(c(o.lt)) * Math.cos(c(o.lg));
  const y = Math.cos(c(o.lt)) * Math.sin(c(o.lg));
  const z = Math.sin(c(o.lt));
  return { x, y, z };
}

export { c, cv }
  `,
  starterCodeTS: `
interface GeoCoord { lt: number; lg: number }
interface Vector3D { x: number; y: number; z: number }

function c(d: number): number {
  const r = d * (Math.PI / 180);
  return r;
}

function cv(o: GeoCoord): Vector3D {
  const x = Math.cos(c(o.lt)) * Math.cos(c(o.lg));
  const y = Math.cos(c(o.lt)) * Math.sin(c(o.lg));
  const z = Math.sin(c(o.lt));
  return { x, y, z };
}

export { c, cv }
  `,
  tests: [
    {
      name: 'Conversão de graus para radianos',
      fn: (exports: any) => {
        const toRad = exports.c || exports.toRadians || exports.degToRad || exports.degreesToRadians
        if (!toRad) throw new Error('Exporte a função de conversão de graus para radianos')
        const result = toRad(180)
        if (Math.abs(result - Math.PI) > 0.001) throw new Error(`Esperado ${Math.PI}, recebido ${result}`)
      }
    },
    {
      name: 'Conversão de coordenadas geográficas para vetor 3D',
      fn: (exports: any) => {
        const convert = exports.cv || exports.toVector || exports.coordToVector || exports.geoToVector
        if (!convert) throw new Error('Exporte a função de conversão de coordenadas')
        const result = convert({ lt: 0, lg: 0 })
        if (!result || typeof result.x !== 'number') throw new Error('Retorne objeto com x, y, z numéricos')
        if (Math.abs(result.x - 1) > 0.001) throw new Error(`Esperado x=1, recebido x=${result.x}`)
      }
    }
  ]
}

export default mission
