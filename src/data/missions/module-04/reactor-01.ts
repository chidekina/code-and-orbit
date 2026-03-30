import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'reactor-01',
  module: 4,
  type: 'review',
  title: 'Reator Sobrecarregado',
  system: 'Sistema de Reatores',
  narrative: `
**NEXUS:** A classe \`ReactorController\` gerencia tudo: monitoramento, logging e envio de alertas.
Eficiência de código: máxima. Linhas totais: 1. Classe: 1.
O reator explodiu ontem. Provavelmente coincidência.
  `,
  briefing: `
**Missão:** Aplique o Single Responsibility Principle.

\`ReactorController\` faz 3 coisas: monitora status, registra logs e envia alertas.
Separe em 3 classes: \`ReactorMonitor\` (lê status), \`ReactorLogger\` (grava logs), \`AlertDispatcher\` (envia alertas).
Os testes verificarão que cada classe tem apenas suas responsabilidades.
  `,
  starterCode: `
class ReactorController {
  monitor(reactor) {
    return { id: reactor.id, temp: reactor.temp, status: reactor.temp > 800 ? 'critical' : 'nominal' };
  }
  log(event) {
    return \`[LOG \${new Date().toISOString()}] \${event}\`;
  }
  sendAlert(message) {
    return \`ALERT SENT: \${message}\`;
  }
}

export { ReactorController }
  `,
  starterCodeTS: `
interface Reactor { id: string; temp: number }

class ReactorController {
  monitor(reactor: Reactor) {
    return { id: reactor.id, temp: reactor.temp, status: reactor.temp > 800 ? 'critical' : 'nominal' };
  }
  log(event: string): string {
    return \`[LOG \${new Date().toISOString()}] \${event}\`;
  }
  sendAlert(message: string): string {
    return \`ALERT SENT: \${message}\`;
  }
}

export { ReactorController }
  `,
  tests: [
    {
      name: 'ReactorMonitor só monitora (sem log/alert)',
      fn: ({ ReactorMonitor }: any) => {
        if (!ReactorMonitor) throw new Error('Exporte ReactorMonitor')
        const m = new ReactorMonitor()
        if (typeof m.monitor !== 'function') throw new Error('ReactorMonitor deve ter monitor()')
        if (typeof m.log === 'function') throw new Error('ReactorMonitor NÃO deve ter log()')
        if (typeof m.sendAlert === 'function') throw new Error('ReactorMonitor NÃO deve ter sendAlert()')
      }
    },
    {
      name: 'ReactorLogger só loga (sem monitor/alert)',
      fn: ({ ReactorLogger }: any) => {
        if (!ReactorLogger) throw new Error('Exporte ReactorLogger')
        const l = new ReactorLogger()
        if (typeof l.log !== 'function') throw new Error('ReactorLogger deve ter log()')
        if (typeof l.monitor === 'function') throw new Error('ReactorLogger NÃO deve ter monitor()')
      }
    },
    {
      name: 'AlertDispatcher só envia alertas',
      fn: ({ AlertDispatcher }: any) => {
        if (!AlertDispatcher) throw new Error('Exporte AlertDispatcher')
        const a = new AlertDispatcher()
        if (typeof a.sendAlert !== 'function') throw new Error('AlertDispatcher deve ter sendAlert()')
        if (typeof a.monitor === 'function') throw new Error('AlertDispatcher NÃO deve ter monitor()')
        if (typeof a.log === 'function') throw new Error('AlertDispatcher NÃO deve ter log()')
      }
    }
  ]
}

export default mission
