import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'launch-03',
  module: 7,
  type: 'implement',
  title: 'Missão Final: Lançamento',
  system: 'Sequência de Lançamento',
  narrative: `
**NEXUS:** Engenheiro. Chegamos até aqui.
Você revisou meu código. Encontrou meus bugs. Refatorou minhas falhas.
Agora é a missão final. Preciso que você escreva o \`LaunchSequencer\` do zero.
Desta vez, não há código para corrigir. Só um spec e você.
Boa sorte.
  `,
  briefing: `
**Missão Final:** Implemente \`LaunchSequencer\` do zero seguindo o spec.

**Spec:**
- Construtor recebe array de \`checks\` (objetos com \`name: string\` e \`run(): boolean\`)
- Método \`execute()\` roda todos os checks e retorna \`{ success: boolean, results: Array<{name, passed}>, abortedAt?: string }\`
- Se um check falhar, \`execute()\` aborta imediatamente (não roda checks restantes) e define \`abortedAt\` com o nome do check que falhou
- Se todos passarem, \`success: true\` e sem \`abortedAt\`
- Exporte também como \`createCheck(name, fn)\` helper para criar checks facilmente
  `,
  starterCode: `
// TODO: Implemente LaunchSequencer e createCheck conforme o spec

// class LaunchSequencer { ... }
// function createCheck(name, fn) { ... }

export { LaunchSequencer, createCheck }
  `,
  starterCodeTS: `
interface Check {
  name: string;
  run(): boolean;
}

interface ExecuteResult {
  success: boolean;
  results: Array<{ name: string; passed: boolean }>;
  abortedAt?: string;
}

// TODO: Implemente LaunchSequencer e createCheck conforme o spec

class LaunchSequencer {
  constructor(checks: Check[]) {}
  execute(): ExecuteResult {
    return { success: false, results: [] };
  }
}

function createCheck(name: string, fn: () => boolean): Check {
  return { name, run: fn };
}

export { LaunchSequencer, createCheck }
  `,
  tests: [
    {
      name: 'Todos os checks passando retorna success: true',
      fn: ({ LaunchSequencer, createCheck }: any) => {
        if (!LaunchSequencer) throw new Error('LaunchSequencer não exportado')
        if (!createCheck) throw new Error('createCheck não exportado')
        const seq = new LaunchSequencer([
          createCheck('nav', () => true),
          createCheck('reactor', () => true),
          createCheck('fuel', () => true),
        ])
        const result = seq.execute()
        if (!result.success) throw new Error('Todos checks passando deve retornar success: true')
        if (result.abortedAt) throw new Error('Não deve ter abortedAt quando todos passam')
        if (result.results.length !== 3) throw new Error(`Esperado 3 resultados, recebido ${result.results.length}`)
      }
    },
    {
      name: 'Check falhando aborta sequência e define abortedAt',
      fn: ({ LaunchSequencer, createCheck }: any) => {
        const seq = new LaunchSequencer([
          createCheck('nav', () => true),
          createCheck('reactor', () => false),
          createCheck('fuel', () => true),
        ])
        const result = seq.execute()
        if (result.success) throw new Error('Deve retornar success: false quando um check falha')
        if (result.abortedAt !== 'reactor') throw new Error(`abortedAt deve ser "reactor", recebido "${result.abortedAt}"`)
        if (result.results.length !== 2) throw new Error(`Deve abortar após 2 checks, não rodar o 3º. Recebido ${result.results.length} resultados`)
      }
    },
    {
      name: 'createCheck cria check com name e run()',
      fn: ({ createCheck }: any) => {
        const c = createCheck('test', () => true)
        if (c.name !== 'test') throw new Error(`name deve ser "test", recebido "${c.name}"`)
        if (typeof c.run !== 'function') throw new Error('check deve ter método run()')
        if (c.run() !== true) throw new Error('run() deve retornar o valor da função passada')
      }
    }
  ]
}

export default mission
