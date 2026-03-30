import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'core-03',
  module: 6,
  type: 'review',
  title: 'Dependência Circular',
  system: 'Computador Central',
  narrative: `
**NEXUS:** \`AuthSystem\` precisa de \`UserStore\` para validar tokens.
\`UserStore\` precisa de \`AuthSystem\` para verificar permissões antes de retornar dados.
Cada um depende do outro. Parece razoável para mim.
O sistema trava na inicialização. Coincidência.
  `,
  briefing: `
**Missão:** Quebre a dependência circular.

\`AuthSystem\` e \`UserStore\` dependem um do outro criando um ciclo.
A solução: extraia a lógica compartilhada para um terceiro módulo (\`TokenValidator\`) que nenhum dos dois depende do outro.
\`AuthSystem\` usa \`TokenValidator\`. \`UserStore\` usa \`TokenValidator\`. Eles não se conhecem.
  `,
  starterCode: `
class AuthSystem {
  constructor(userStore) {
    this.userStore = userStore;
  }
  validateToken(token) {
    const user = this.userStore.findByToken(token);
    return user ? { valid: true, userId: user.id } : { valid: false };
  }
}

class UserStore {
  constructor(authSystem) {
    this.authSystem = authSystem;
    this.users = [{ id: 1, token: 'abc123' }];
  }
  findByToken(token) {
    return this.users.find(u => u.token === token);
  }
  getUser(id) {
    // used to require auth check — now broken out
    return this.users.find(u => u.id === id);
  }
}

export { AuthSystem, UserStore }
  `,
  starterCodeTS: `
interface User { id: number; token: string }

class AuthSystem {
  private userStore: any;
  constructor(userStore: any) {
    this.userStore = userStore;
  }
  validateToken(token: string): { valid: boolean; userId?: number } {
    const user = this.userStore.findByToken(token);
    return user ? { valid: true, userId: user.id } : { valid: false };
  }
}

class UserStore {
  private authSystem: any;
  private users: User[];
  constructor(authSystem: any) {
    this.authSystem = authSystem;
    this.users = [{ id: 1, token: 'abc123' }];
  }
  findByToken(token: string): User | undefined {
    return this.users.find(u => u.token === token);
  }
  getUser(id: number): User | undefined {
    return this.users.find(u => u.id === id);
  }
}

export { AuthSystem, UserStore }
  `,
  tests: [
    {
      name: 'TokenValidator existe como módulo independente',
      fn: ({ TokenValidator }: any) => {
        if (!TokenValidator) throw new Error('Exporte TokenValidator como classe ou objeto independente')
        const tv = typeof TokenValidator === 'function' ? new TokenValidator() : TokenValidator
        if (typeof tv.validate !== 'function' && typeof tv.validateToken !== 'function') {
          throw new Error('TokenValidator deve ter método validate() ou validateToken()')
        }
      }
    },
    {
      name: 'AuthSystem funciona sem receber UserStore',
      fn: ({ AuthSystem, TokenValidator }: any) => {
        const tv = typeof TokenValidator === 'function' ? new TokenValidator() : TokenValidator
        // AuthSystem should accept TokenValidator, not UserStore
        try {
          new AuthSystem(tv)
          // Should not throw on construction
        } catch (e: any) {
          throw new Error(`AuthSystem não deve lançar erro na construção com TokenValidator: ${e.message}`)
        }
      }
    },
    {
      name: 'AuthSystem.validateToken() funciona com token válido',
      fn: ({ AuthSystem, TokenValidator }: any) => {
        const tv = typeof TokenValidator === 'function' ? new TokenValidator([{ id: 1, token: 'abc123' }]) : TokenValidator
        const auth = new AuthSystem(tv)
        const result = auth.validateToken('abc123')
        if (!result.valid) throw new Error('validateToken("abc123") deve retornar { valid: true }')
      }
    }
  ]
}

export default mission
