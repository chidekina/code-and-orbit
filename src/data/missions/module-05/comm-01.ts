import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'comm-01',
  module: 5,
  type: 'refactor',
  title: 'Fábrica de Protocolos',
  system: 'Sistema de Comunicação',
  narrative: `
**NEXUS:** Para criar um canal de comunicação, o código instancia diretamente \`RadioChannel\`, \`LaserChannel\` ou \`QuantumChannel\` dependendo de uma string.
Toda vez que adiciono um novo protocolo, preciso modificar o código cliente.
Já quebrei o sistema 3 vezes assim.
  `,
  briefing: `
**Missão:** Implemente o Factory Method pattern.

Crie uma função \`createChannel(type)\` que retorna o objeto correto sem que o código cliente precise conhecer as classes concretas.
Cada canal deve ter um método \`connect()\` que retorna uma string identificando o tipo.
Os testes verificarão que \`createChannel\` retorna objetos com \`connect()\` para cada tipo.
  `,
  starterCode: `
class RadioChannel {
  connect() { return 'Connected via radio frequency'; }
}
class LaserChannel {
  connect() { return 'Connected via laser link'; }
}
class QuantumChannel {
  connect() { return 'Connected via quantum entanglement'; }
}

// TODO: Crie createChannel(type) que retorna o canal correto
// sem expor as classes concretas

function createChannel(type) {
  if (type === 'radio') return new RadioChannel();
  if (type === 'laser') return new LaserChannel();
  if (type === 'quantum') return new QuantumChannel();
  throw new Error('Unknown channel type');
}

export { createChannel }
  `,
  starterCodeTS: `
class RadioChannel {
  connect(): string { return 'Connected via radio frequency'; }
}
class LaserChannel {
  connect(): string { return 'Connected via laser link'; }
}
class QuantumChannel {
  connect(): string { return 'Connected via quantum entanglement'; }
}

function createChannel(type: string): { connect: () => string } {
  if (type === 'radio') return new RadioChannel();
  if (type === 'laser') return new LaserChannel();
  if (type === 'quantum') return new QuantumChannel();
  throw new Error('Unknown channel type');
}

export { createChannel }
  `,
  tests: [
    {
      name: 'createChannel("radio") retorna objeto com connect()',
      fn: ({ createChannel }: any) => {
        if (!createChannel) throw new Error('createChannel não exportado')
        const ch = createChannel('radio')
        if (typeof ch.connect !== 'function') throw new Error('Canal deve ter método connect()')
        const msg = ch.connect()
        if (!msg.toLowerCase().includes('radio')) throw new Error('radio channel deve mencionar "radio" no connect()')
      }
    },
    {
      name: 'createChannel suporta todos os tipos sem modificação do cliente',
      fn: ({ createChannel }: any) => {
        const types = ['radio', 'laser', 'quantum']
        for (const t of types) {
          const ch = createChannel(t)
          if (typeof ch.connect !== 'function') throw new Error(`${t} channel deve ter connect()`)
        }
      }
    },
    {
      name: 'Tipo desconhecido lança erro',
      fn: ({ createChannel }: any) => {
        try {
          createChannel('telepathy')
          throw new Error('Deveria lançar erro para tipo desconhecido')
        } catch (e: any) {
          if (e.message === 'Deveria lançar erro para tipo desconhecido') throw e
        }
      }
    }
  ]
}

export default mission
