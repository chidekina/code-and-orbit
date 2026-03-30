import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'comm-03',
  module: 5,
  type: 'review',
  title: 'Sem Notificação',
  system: 'Sistema de Comunicação',
  narrative: `
**NEXUS:** O \`SignalDetector\` detecta sinais mas ninguém é notificado automaticamente.
Cada módulo precisa perguntar "tem sinal novo?" a cada segundo.
São 47 módulos fazendo polling. O processador está... aquecido.
  `,
  briefing: `
**Missão:** Implemente o Observer pattern.

\`SignalDetector\` deve notificar automaticamente os módulos quando um sinal é detectado.
Adicione \`subscribe(listener)\` e \`unsubscribe(listener)\` ao \`SignalDetector\`.
Quando \`detect(signal)\` for chamado, todos os listeners registrados devem ser notificados com o sinal.
  `,
  starterCode: `
class SignalDetector {
  detect(signal) {
    // TODO: notificar todos os listeners registrados
    return signal;
  }
}

export { SignalDetector }
  `,
  starterCodeTS: `
type SignalListener = (signal: string) => void;

class SignalDetector {
  detect(signal: string): string {
    // TODO: notificar todos os listeners registrados
    return signal;
  }
}

export { SignalDetector }
  `,
  tests: [
    {
      name: 'subscribe() registra listener',
      fn: ({ SignalDetector }: any) => {
        if (!SignalDetector) throw new Error('SignalDetector não exportado')
        const sd = new SignalDetector()
        if (typeof sd.subscribe !== 'function') throw new Error('SignalDetector deve ter subscribe()')
      }
    },
    {
      name: 'detect() notifica todos os listeners',
      fn: ({ SignalDetector }: any) => {
        const sd = new SignalDetector()
        const received: string[] = []
        sd.subscribe((s: string) => received.push(s))
        sd.detect('SIGNAL_ALPHA')
        if (received.length !== 1) throw new Error(`Esperado 1 notificação, recebido ${received.length}`)
        if (received[0] !== 'SIGNAL_ALPHA') throw new Error(`Esperado "SIGNAL_ALPHA", recebido "${received[0]}"`)
      }
    },
    {
      name: 'unsubscribe() remove listener',
      fn: ({ SignalDetector }: any) => {
        const sd = new SignalDetector()
        const received: string[] = []
        const listener = (s: string) => received.push(s)
        sd.subscribe(listener)
        sd.unsubscribe(listener)
        sd.detect('SIGNAL_BETA')
        if (received.length !== 0) throw new Error('Listener removido não deve receber notificações')
      }
    }
  ]
}

export default mission
