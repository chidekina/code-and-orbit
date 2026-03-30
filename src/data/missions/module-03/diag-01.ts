import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'diag-01',
  module: 3,
  type: 'review',
  title: 'Código Intestável',
  system: 'Diagnóstico da Nave',
  narrative: `
**NEXUS:** O módulo de diagnóstico funciona perfeitamente em produção.
Tentei escrever testes, mas eles falham aleatoriamente dependendo da hora do dia.
Provavelmente problema nos testes, não no código.
  `,
  briefing: `
**Missão:** Torne a função \`getDiagnosticReport\` testável.

O problema: ela lê \`Date.now()\` e \`Math.random()\` diretamente, tornando os resultados imprevisíveis.
Refatore para que a função aceite \`timestamp\` e \`randomSeed\` como parâmetros.
Os testes verificarão que, com os mesmos inputs, ela retorna o mesmo output (função pura).
  `,
  starterCode: `
const diagnosticLog = [];

function getDiagnosticReport(systemName) {
  const timestamp = Date.now();
  const id = Math.random().toString(36).slice(2);
  const report = {
    id,
    system: systemName,
    timestamp,
    status: timestamp % 2 === 0 ? 'nominal' : 'warning'
  };
  diagnosticLog.push(report);
  return report;
}

export { getDiagnosticReport }
  `,
  starterCodeTS: `
interface DiagnosticReport {
  id: string;
  system: string;
  timestamp: number;
  status: 'nominal' | 'warning';
}

const diagnosticLog: DiagnosticReport[] = [];

function getDiagnosticReport(systemName: string): DiagnosticReport {
  const timestamp = Date.now();
  const id = Math.random().toString(36).slice(2);
  const report: DiagnosticReport = {
    id,
    system: systemName,
    timestamp,
    status: timestamp % 2 === 0 ? 'nominal' : 'warning'
  };
  diagnosticLog.push(report);
  return report;
}

export { getDiagnosticReport }
  `,
  tests: [
    {
      name: 'getDiagnosticReport aceita timestamp como parâmetro',
      fn: ({ getDiagnosticReport }: any) => {
        if (!getDiagnosticReport) throw new Error('getDiagnosticReport não exportado')
        const r1 = getDiagnosticReport('reactor', 1000, 'abc')
        const r2 = getDiagnosticReport('reactor', 1000, 'abc')
        if (r1.status !== r2.status) throw new Error('Com mesmo timestamp, status deve ser determinístico')
      }
    },
    {
      name: 'getDiagnosticReport aceita id/seed como parâmetro',
      fn: ({ getDiagnosticReport }: any) => {
        const r1 = getDiagnosticReport('nav', 2000, 'seed-x')
        const r2 = getDiagnosticReport('nav', 2000, 'seed-x')
        if (r1.id !== r2.id) throw new Error('Com mesmo seed, id deve ser determinístico')
      }
    },
    {
      name: 'Não depende de estado global (diagnosticLog)',
      fn: ({ getDiagnosticReport }: any) => {
        // Call multiple times — should not accumulate side effects that change output
        getDiagnosticReport('test', 100, 'a')
        getDiagnosticReport('test', 100, 'a')
        const r = getDiagnosticReport('test', 100, 'a')
        if (!r || !r.system) throw new Error('Deve retornar objeto com propriedade system')
      }
    }
  ]
}

export default mission
