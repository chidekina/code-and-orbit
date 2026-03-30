import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'reactor-03',
  module: 4,
  type: 'review',
  title: 'Herança Quebrada',
  system: 'Sistema de Reatores',
  narrative: `
**NEXUS:** \`EmergencyReactor\` herda de \`Reactor\` mas sobrescreve \`shutdown()\` para lançar um erro.
"Reatores de emergência não podem ser desligados." Faz sentido, não?
O sistema de segurança que chama \`shutdown()\` em todos os reatores discorda.
  `,
  briefing: `
**Missão:** Corrija a violação do Liskov Substitution Principle.

\`EmergencyReactor\` sobrescreve \`shutdown()\` lançando um erro, quebrando o contrato da classe base.
Qualquer código que use \`Reactor\` deve funcionar com \`EmergencyReactor\` sem surpresas.
Corrija para que \`shutdown()\` em \`EmergencyReactor\` funcione (pode retornar um status diferente, mas não lançar).
  `,
  starterCode: `
class Reactor {
  shutdown() {
    return { success: true, message: 'Reactor shutdown complete' };
  }
}

class EmergencyReactor extends Reactor {
  shutdown() {
    throw new Error('Emergency reactors cannot be shut down!');
  }
}

export { Reactor, EmergencyReactor }
  `,
  starterCodeTS: `
class Reactor {
  shutdown(): { success: boolean; message: string } {
    return { success: true, message: 'Reactor shutdown complete' };
  }
}

class EmergencyReactor extends Reactor {
  shutdown(): { success: boolean; message: string } {
    throw new Error('Emergency reactors cannot be shut down!');
  }
}

export { Reactor, EmergencyReactor }
  `,
  tests: [
    {
      name: 'Reactor.shutdown() retorna { success: true }',
      fn: ({ Reactor }: any) => {
        if (!Reactor) throw new Error('Reactor não exportado')
        const r = new Reactor()
        const result = r.shutdown()
        if (!result.success) throw new Error('Reactor.shutdown() deve retornar success: true')
      }
    },
    {
      name: 'EmergencyReactor.shutdown() não lança erro',
      fn: ({ EmergencyReactor }: any) => {
        if (!EmergencyReactor) throw new Error('EmergencyReactor não exportado')
        const er = new EmergencyReactor()
        try {
          const result = er.shutdown()
          if (typeof result !== 'object' || result === null) throw new Error('shutdown() deve retornar um objeto')
        } catch (e: any) {
          throw new Error(`EmergencyReactor.shutdown() não deve lançar erro: ${e.message}`)
        }
      }
    },
    {
      name: 'EmergencyReactor é substituível por Reactor',
      fn: ({ Reactor, EmergencyReactor }: any) => {
        function safeShutdown(reactor: any) { return reactor.shutdown() }
        const base = new Reactor()
        const emergency = new EmergencyReactor()
        const r1 = safeShutdown(base)
        const r2 = safeShutdown(emergency)
        if (typeof r1.success !== 'boolean' || typeof r2.success !== 'boolean') {
          throw new Error('Ambos devem retornar objeto com propriedade success boolean')
        }
      }
    }
  ]
}

export default mission
