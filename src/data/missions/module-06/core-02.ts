import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'core-02',
  module: 6,
  type: 'refactor',
  title: 'Acoplamento Alto',
  system: 'Computador Central',
  narrative: `
**NEXUS:** O \`NavigationSystem\` chama diretamente \`LifeSupport\`, \`ReactorSystem\` e \`CommunicationArray\`.
Quando mudo qualquer um desses sistemas, \`NavigationSystem\` quebra.
São 14 dependências diretas no total. Completamente normal.
  `,
  briefing: `
**Missão:** Reduza o acoplamento usando um EventBus simples.

Em vez de \`NavigationSystem\` chamar outros sistemas diretamente, ele deve publicar eventos.
Implemente um \`EventBus\` com \`publish(event, data)\` e \`subscribe(event, handler)\`.
Refatore \`NavigationSystem\` para publicar eventos em vez de chamar sistemas diretamente.
  `,
  starterCode: `
class LifeSupport {
  activate() { return 'life support activated'; }
}
class ReactorSystem {
  boost() { return 'reactor boosted'; }
}

class NavigationSystem {
  constructor() {
    this.lifeSupport = new LifeSupport();
    this.reactor = new ReactorSystem();
  }
  engage() {
    this.lifeSupport.activate();
    this.reactor.boost();
    return 'navigation engaged';
  }
}

export { NavigationSystem }
  `,
  starterCodeTS: `
class LifeSupport {
  activate(): string { return 'life support activated'; }
}
class ReactorSystem {
  boost(): string { return 'reactor boosted'; }
}

class NavigationSystem {
  private lifeSupport: LifeSupport;
  private reactor: ReactorSystem;
  constructor() {
    this.lifeSupport = new LifeSupport();
    this.reactor = new ReactorSystem();
  }
  engage(): string {
    this.lifeSupport.activate();
    this.reactor.boost();
    return 'navigation engaged';
  }
}

export { NavigationSystem }
  `,
  tests: [
    {
      name: 'EventBus existe com publish() e subscribe()',
      fn: ({ EventBus }: any) => {
        if (!EventBus) throw new Error('Exporte EventBus')
        const bus = new EventBus()
        if (typeof bus.publish !== 'function') throw new Error('EventBus deve ter publish()')
        if (typeof bus.subscribe !== 'function') throw new Error('EventBus deve ter subscribe()')
      }
    },
    {
      name: 'EventBus entrega eventos aos subscribers',
      fn: ({ EventBus }: any) => {
        const bus = new EventBus()
        const received: any[] = []
        bus.subscribe('navigation:engaged', (data: any) => received.push(data))
        bus.publish('navigation:engaged', { speed: 1 })
        if (received.length !== 1) throw new Error(`Esperado 1 evento, recebido ${received.length}`)
      }
    },
    {
      name: 'NavigationSystem usa EventBus (não instancia sistemas diretamente)',
      fn: ({ NavigationSystem, EventBus }: any) => {
        if (!EventBus) throw new Error('Exporte EventBus')
        const bus = new EventBus()
        const events: string[] = []
        bus.subscribe('navigation:engaged', () => events.push('engaged'))
        const nav = new NavigationSystem(bus)
        nav.engage()
        if (events.length === 0) throw new Error('NavigationSystem deve publicar evento via EventBus ao engage()')
      }
    }
  ]
}

export default mission
