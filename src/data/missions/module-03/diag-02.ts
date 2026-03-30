import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'diag-02',
  module: 3,
  type: 'refactor',
  title: 'Testes Incompletos',
  system: 'Diagnóstico da Nave',
  narrative: `
**NEXUS:** Cobertura de testes: 100%. Todos os testes passam.
O sistema de parsing de sensores está completamente validado.
...Sim, escrevi exatamente um teste. Para o caso feliz.
  `,
  briefing: `
**Missão:** A função \`parseSensorData\` tem apenas o happy path testado.
Adicione tratamento para os casos de borda:
- String vazia → retorne \`null\`
- Formato inválido (sem \`=\`) → retorne \`null\`
- Valor não-numérico → retorne \`null\`

Os testes verificarão que esses casos são tratados corretamente.
  `,
  starterCode: `
function parseSensorData(raw) {
  const [key, value] = raw.split('=');
  return { sensor: key, value: parseFloat(value) };
}

export { parseSensorData }
  `,
  starterCodeTS: `
interface SensorReading {
  sensor: string;
  value: number;
}

function parseSensorData(raw: string): SensorReading | null {
  const [key, value] = raw.split('=');
  return { sensor: key, value: parseFloat(value) };
}

export { parseSensorData }
  `,
  tests: [
    {
      name: 'Happy path: "temp=42.5" retorna { sensor: "temp", value: 42.5 }',
      fn: ({ parseSensorData }: any) => {
        if (!parseSensorData) throw new Error('parseSensorData não exportado')
        const r = parseSensorData('temp=42.5')
        if (!r || r.sensor !== 'temp' || r.value !== 42.5) throw new Error(`Esperado {sensor:"temp",value:42.5}, recebido ${JSON.stringify(r)}`)
      }
    },
    {
      name: 'String vazia retorna null',
      fn: ({ parseSensorData }: any) => {
        const r = parseSensorData('')
        if (r !== null) throw new Error(`String vazia deve retornar null, recebido ${JSON.stringify(r)}`)
      }
    },
    {
      name: 'Formato inválido (sem "=") retorna null',
      fn: ({ parseSensorData }: any) => {
        const r = parseSensorData('invalido')
        if (r !== null) throw new Error(`Formato sem "=" deve retornar null, recebido ${JSON.stringify(r)}`)
      }
    },
    {
      name: 'Valor não-numérico retorna null',
      fn: ({ parseSensorData }: any) => {
        const r = parseSensorData('sensor=NaN')
        if (r !== null) throw new Error(`Valor NaN deve retornar null, recebido ${JSON.stringify(r)}`)
      }
    }
  ]
}

export default mission
