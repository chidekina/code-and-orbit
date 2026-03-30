import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'launch-01',
  module: 7,
  type: 'refactor',
  title: 'Refactor Contínuo',
  system: 'Sequência de Lançamento',
  narrative: `
**NEXUS:** O módulo de pré-lançamento foi escrito há 3 anos e nunca tocado.
"Se está funcionando, não mexa." É a sabedoria convencional.
Mas agora precisamos adicionar uma nova checagem e o código é... intimidador.
  `,
  briefing: `
**Missão:** Refatore o código para torná-lo extensível antes de adicionar a nova feature.

A função \`preLaunchCheck\` tem 4 verificações inline com lógica duplicada.
Antes de adicionar a 5ª verificação, refatore: extraia cada verificação como um objeto com \`name\` e \`check()\`.
Depois adicione a verificação de \`fuelLevel >= 80\` como o 5º item.
Os testes verificarão estrutura e comportamento.
  `,
  starterCode: `
function preLaunchCheck(systems) {
  const results = [];

  if (!systems.navigation) {
    results.push({ check: 'navigation', passed: false, reason: 'Navigation offline' });
  } else {
    results.push({ check: 'navigation', passed: true, reason: 'OK' });
  }

  if (!systems.lifeSupport) {
    results.push({ check: 'lifeSupport', passed: false, reason: 'Life support offline' });
  } else {
    results.push({ check: 'lifeSupport', passed: true, reason: 'OK' });
  }

  if (!systems.reactor || systems.reactor < 50) {
    results.push({ check: 'reactor', passed: false, reason: 'Reactor power insufficient' });
  } else {
    results.push({ check: 'reactor', passed: true, reason: 'OK' });
  }

  if (!systems.communications) {
    results.push({ check: 'communications', passed: false, reason: 'Comms offline' });
  } else {
    results.push({ check: 'communications', passed: true, reason: 'OK' });
  }

  return results;
}

export { preLaunchCheck }
  `,
  starterCodeTS: `
interface SystemsState {
  navigation: boolean;
  lifeSupport: boolean;
  reactor: number;
  communications: boolean;
  fuelLevel?: number;
}

interface CheckResult {
  check: string;
  passed: boolean;
  reason: string;
}

function preLaunchCheck(systems: SystemsState): CheckResult[] {
  const results: CheckResult[] = [];

  if (!systems.navigation) {
    results.push({ check: 'navigation', passed: false, reason: 'Navigation offline' });
  } else {
    results.push({ check: 'navigation', passed: true, reason: 'OK' });
  }

  if (!systems.lifeSupport) {
    results.push({ check: 'lifeSupport', passed: false, reason: 'Life support offline' });
  } else {
    results.push({ check: 'lifeSupport', passed: true, reason: 'OK' });
  }

  if (!systems.reactor || systems.reactor < 50) {
    results.push({ check: 'reactor', passed: false, reason: 'Reactor power insufficient' });
  } else {
    results.push({ check: 'reactor', passed: true, reason: 'OK' });
  }

  if (!systems.communications) {
    results.push({ check: 'communications', passed: false, reason: 'Comms offline' });
  } else {
    results.push({ check: 'communications', passed: true, reason: 'OK' });
  }

  return results;
}

export { preLaunchCheck }
  `,
  tests: [
    {
      name: 'preLaunchCheck retorna 5 verificações após refactor',
      fn: ({ preLaunchCheck }: any) => {
        if (!preLaunchCheck) throw new Error('preLaunchCheck não exportado')
        const result = preLaunchCheck({
          navigation: true, lifeSupport: true, reactor: 90,
          communications: true, fuelLevel: 85
        })
        if (result.length !== 5) throw new Error(`Esperado 5 verificações (incluindo fuelLevel), recebido ${result.length}`)
      }
    },
    {
      name: 'Verificação de fuelLevel funciona',
      fn: ({ preLaunchCheck }: any) => {
        const lowFuel = preLaunchCheck({
          navigation: true, lifeSupport: true, reactor: 90,
          communications: true, fuelLevel: 50
        })
        const fuelCheck = lowFuel.find((r: any) => r.check === 'fuelLevel' || r.check.includes('fuel'))
        if (!fuelCheck) throw new Error('Deve existir verificação de fuelLevel')
        if (fuelCheck.passed) throw new Error('fuelLevel=50 deve falhar (mínimo 80)')
      }
    },
    {
      name: 'Todos os sistemas OK retorna todas verificações passed',
      fn: ({ preLaunchCheck }: any) => {
        const result = preLaunchCheck({
          navigation: true, lifeSupport: true, reactor: 90,
          communications: true, fuelLevel: 90
        })
        const failed = result.filter((r: any) => !r.passed)
        if (failed.length > 0) throw new Error(`Todos sistemas OK mas ${failed.length} verificação(ões) falharam: ${failed.map((r: any) => r.check).join(', ')}`)
      }
    }
  ]
}

export default mission
