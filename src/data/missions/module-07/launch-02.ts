import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'launch-02',
  module: 7,
  type: 'review',
  title: 'Feedback Lento',
  system: 'Sequência de Lançamento',
  narrative: `
**NEXUS:** O validador de coordenadas de lançamento funciona.
Mas o pipeline de validação roda 6 verificações em série, cada uma esperando a anterior.
O time de missão espera 6 segundos para saber se as coordenadas são válidas.
Isso é... aceitável?
  `,
  briefing: `
**Missão:** Identifique e corrija o que bloqueia feedback rápido.

A função \`validateLaunchCoordinates\` roda verificações em série com delays simulados.
Verificações independentes devem poder rodar em paralelo.
Refatore para que verificações independentes rodem concorrentemente.
Os testes verificarão que o resultado é o mesmo mas o tempo é reduzido.
  `,
  starterCode: `
async function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function validateLaunchCoordinates(coords) {
  const results = [];

  await delay(10);
  results.push({ check: 'range', passed: coords.x >= -180 && coords.x <= 180 });

  await delay(10);
  results.push({ check: 'altitude', passed: coords.altitude > 0 });

  await delay(10);
  results.push({ check: 'clearance', passed: coords.clearanceCode === 'ALPHA' });

  return results;
}

export { validateLaunchCoordinates }
  `,
  starterCodeTS: `
interface LaunchCoords {
  x: number;
  altitude: number;
  clearanceCode: string;
}

async function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function validateLaunchCoordinates(coords: LaunchCoords): Promise<Array<{ check: string; passed: boolean }>> {
  const results = [];

  await delay(10);
  results.push({ check: 'range', passed: coords.x >= -180 && coords.x <= 180 });

  await delay(10);
  results.push({ check: 'altitude', passed: coords.altitude > 0 });

  await delay(10);
  results.push({ check: 'clearance', passed: coords.clearanceCode === 'ALPHA' });

  return results;
}

export { validateLaunchCoordinates }
  `,
  tests: [
    {
      name: 'validateLaunchCoordinates retorna 3 verificações',
      fn: async ({ validateLaunchCoordinates }: any) => {
        if (!validateLaunchCoordinates) throw new Error('validateLaunchCoordinates não exportado')
        const result = await validateLaunchCoordinates({ x: 45, altitude: 100, clearanceCode: 'ALPHA' })
        if (!Array.isArray(result) || result.length !== 3) throw new Error(`Esperado array com 3 resultados, recebido ${result?.length}`)
      }
    },
    {
      name: 'Coordenadas válidas retornam todas as verificações como passed',
      fn: async ({ validateLaunchCoordinates }: any) => {
        const result = await validateLaunchCoordinates({ x: 45, altitude: 100, clearanceCode: 'ALPHA' })
        const failed = result.filter((r: any) => !r.passed)
        if (failed.length > 0) throw new Error(`Coordenadas válidas mas ${failed.length} verificação(ões) falharam`)
      }
    },
    {
      name: 'Verificações rodam em paralelo (Promise.all ou similar)',
      fn: async ({ validateLaunchCoordinates }: any) => {
        const start = Date.now()
        await validateLaunchCoordinates({ x: 45, altitude: 100, clearanceCode: 'ALPHA' })
        const elapsed = Date.now() - start
        // Serial: ~30ms. Parallel: ~10ms. Allow generous margin.
        if (elapsed > 25) throw new Error(`Verificações em série detectadas: ${elapsed}ms. Use Promise.all para rodar em paralelo (~10ms)`)
      }
    }
  ]
}

export default mission
