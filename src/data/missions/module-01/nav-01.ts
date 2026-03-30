import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'nav-01',
  module: 1,
  type: 'review',
  title: 'Rota Corrompida',
  system: 'Sistema de Navegação',
  narrative: `
**NEXUS:** Sistema de navegação inicializado. Calculei a rota para Kepler-442b.
Porém, os sensores indicam desvio de 0.3 UA. Revisei meu código mas não encontrei o problema.
Engenheiro, preciso de um segundo par de olhos.
  `,
  briefing: `
**Missão:** Encontre e corrija o bug no cálculo de distância.

A função \`calculateDistance\` retorna valores incorretos. Há exatamente **1 bug** no código abaixo.
Corrija-o para que os testes passem.
  `,
  starterCode: `
// NEXUS Navigation Module v1.2
// BUG REPORT: calculateDistance retorna valores errados

function calculateDistance(points) {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}

export { calculateDistance }
  `,
  starterCodeTS: `
// NEXUS Navigation Module v1.2
// BUG REPORT: calculateDistance retorna valores errados

interface Point { x: number; y: number }

function calculateDistance(points: Point[]): number {
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }
  return total;
}

export { calculateDistance }
  `,
  tests: [
    {
      name: 'Distância entre 2 pontos',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 0, y: 0 }, { x: 3, y: 4 }])
        if (Math.abs(result - 5) > 0.001) throw new Error(`Esperado 5, recebido ${result}`)
      }
    },
    {
      name: 'Distância entre 3 pontos',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 0, y: 0 }, { x: 3, y: 4 }, { x: 6, y: 8 }])
        if (Math.abs(result - 10) > 0.001) throw new Error(`Esperado 10, recebido ${result}`)
      }
    },
    {
      name: 'Ponto único retorna 0',
      fn: ({ calculateDistance }: any) => {
        const result = calculateDistance([{ x: 5, y: 5 }])
        if (result !== 0) throw new Error(`Esperado 0, recebido ${result}`)
      }
    }
  ]
}

export default mission
