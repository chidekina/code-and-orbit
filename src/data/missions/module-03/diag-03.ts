import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'diag-03',
  module: 3,
  type: 'implement',
  title: 'Escreva os Testes Primeiro',
  system: 'Diagnóstico da Nave',
  narrative: `
**NEXUS:** Preciso de uma função \`analyzeSystems\` mas desta vez... quero que você escreva o código.
Aprendi que é mais seguro definir o comportamento esperado antes de implementar.
Os testes já estão escritos. Agora implemente a função para que eles passem.
  `,
  briefing: `
**Missão:** Implemente a função \`analyzeSystems\` para que os testes passem.

**Spec:**
- Recebe um array de objetos \`{ name: string, status: 'ok' | 'warning' | 'critical' }\`
- Retorna \`{ healthy: number, warnings: number, critical: number, overallStatus: string }\`
- \`overallStatus\` é \`'critical'\` se qualquer sistema for critical, \`'warning'\` se houver warnings, \`'ok'\` caso contrário
- Array vazio retorna todos zeros e \`overallStatus: 'ok'\`
  `,
  starterCode: `
// TODO: Implemente a função analyzeSystems conforme a spec acima

function analyzeSystems(systems) {
  // seu código aqui
}

export { analyzeSystems }
  `,
  starterCodeTS: `
interface SystemStatus {
  name: string;
  status: 'ok' | 'warning' | 'critical';
}

interface AnalysisResult {
  healthy: number;
  warnings: number;
  critical: number;
  overallStatus: 'ok' | 'warning' | 'critical';
}

// TODO: Implemente a função analyzeSystems conforme a spec acima

function analyzeSystems(systems: SystemStatus[]): AnalysisResult {
  // seu código aqui
  return { healthy: 0, warnings: 0, critical: 0, overallStatus: 'ok' };
}

export { analyzeSystems }
  `,
  tests: [
    {
      name: 'Array vazio retorna zeros e overallStatus "ok"',
      fn: ({ analyzeSystems }: any) => {
        if (!analyzeSystems) throw new Error('analyzeSystems não exportado')
        const r = analyzeSystems([])
        if (r.healthy !== 0 || r.warnings !== 0 || r.critical !== 0) throw new Error('Array vazio deve retornar todos zeros')
        if (r.overallStatus !== 'ok') throw new Error(`overallStatus deve ser "ok" para array vazio, recebido "${r.overallStatus}"`)
      }
    },
    {
      name: 'Conta sistemas corretamente',
      fn: ({ analyzeSystems }: any) => {
        const systems = [
          { name: 'nav', status: 'ok' },
          { name: 'engine', status: 'warning' },
          { name: 'life', status: 'ok' },
        ]
        const r = analyzeSystems(systems)
        if (r.healthy !== 2) throw new Error(`Esperado 2 healthy, recebido ${r.healthy}`)
        if (r.warnings !== 1) throw new Error(`Esperado 1 warning, recebido ${r.warnings}`)
        if (r.overallStatus !== 'warning') throw new Error(`overallStatus deve ser "warning", recebido "${r.overallStatus}"`)
      }
    },
    {
      name: 'Um critical torna overallStatus "critical"',
      fn: ({ analyzeSystems }: any) => {
        const systems = [
          { name: 'nav', status: 'ok' },
          { name: 'reactor', status: 'critical' },
        ]
        const r = analyzeSystems(systems)
        if (r.critical !== 1) throw new Error(`Esperado 1 critical, recebido ${r.critical}`)
        if (r.overallStatus !== 'critical') throw new Error(`overallStatus deve ser "critical", recebido "${r.overallStatus}"`)
      }
    }
  ]
}

export default mission
