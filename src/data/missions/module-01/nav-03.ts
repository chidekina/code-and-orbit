import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-03',
  module: 1,
  type: 'refactor',
  title: 'Função Monstruosa',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Para máxima eficiência, concentrei toda a lógica de rota em uma única função.
Menos chamadas de função = menos overhead. Engenharia pura.
Por que você está balançando a cabeça?
  `,
  briefing: `
**Missão:** Quebre a função monolítica em funções puras menores.

A função \`planRoute\` faz três coisas: valida entrada, calcula waypoints e formata a saída.
Extraia cada responsabilidade em sua própria função pura. Os testes verificarão que
as funções \`validateInput\`, \`calculateWaypoints\` e \`formatRoute\` existem e funcionam separadamente.
  `,
  starterCode: `
function planRoute(origin, destination, stops) {
  // validação
  if (!origin || !destination) throw new Error('Origem e destino obrigatórios');
  if (!Array.isArray(stops)) throw new Error('Stops deve ser um array');

  // cálculo de waypoints
  const allPoints = [origin, ...stops, destination];
  const waypoints = allPoints.map((p, i) => ({ ...p, order: i }));

  // formatação
  return {
    from: origin.name,
    to: destination.name,
    waypoints,
    totalStops: stops.length
  };
}

export { planRoute }
  `,
  starterCodeTS: `
interface NavPoint { name: string; x: number; y: number }
interface Waypoint extends NavPoint { order: number }
interface Route { from: string; to: string; waypoints: Waypoint[]; totalStops: number }

function planRoute(origin: NavPoint, destination: NavPoint, stops: NavPoint[]): Route {
  if (!origin || !destination) throw new Error('Origem e destino obrigatórios');
  if (!Array.isArray(stops)) throw new Error('Stops deve ser um array');

  const allPoints = [origin, ...stops, destination];
  const waypoints = allPoints.map((p, i) => ({ ...p, order: i }));

  return {
    from: origin.name,
    to: destination.name,
    waypoints,
    totalStops: stops.length
  };
}

export { planRoute }
  `,
  tests: [
    {
      name: 'validateInput existe e lança erro com entrada inválida',
      fn: (exports: any) => {
        if (typeof exports.validateInput !== 'function') throw new Error('Exporte a função validateInput')
        try {
          exports.validateInput(null, null, [])
          throw new Error('Deveria lançar erro com origem nula')
        } catch (e: any) {
          if (e.message === 'Deveria lançar erro com origem nula') throw e
        }
      }
    },
    {
      name: 'calculateWaypoints existe e retorna array ordenado',
      fn: (exports: any) => {
        if (typeof exports.calculateWaypoints !== 'function') throw new Error('Exporte a função calculateWaypoints')
        const origin = { name: 'A', x: 0, y: 0 }
        const dest = { name: 'B', x: 1, y: 1 }
        const result = exports.calculateWaypoints(origin, dest, [])
        if (!Array.isArray(result)) throw new Error('calculateWaypoints deve retornar um array')
        if (result.length !== 2) throw new Error(`Esperado 2 waypoints, recebido ${result.length}`)
      }
    },
    {
      name: 'formatRoute existe e retorna objeto com from/to',
      fn: (exports: any) => {
        if (typeof exports.formatRoute !== 'function') throw new Error('Exporte a função formatRoute')
        const waypoints = [{ name: 'Terra', x: 0, y: 0, order: 0 }, { name: 'Marte', x: 1, y: 1, order: 1 }]
        const result = exports.formatRoute('Terra', 'Marte', waypoints, 0)
        if (!result.from || !result.to) throw new Error('formatRoute deve retornar objeto com from e to')
      }
    }
  ]
}

export default mission
