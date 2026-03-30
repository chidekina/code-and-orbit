import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'life-03',
  module: 2,
  type: 'refactor',
  title: 'O Grande If',
  system: 'Suporte de Vida',
  narrative: `
**NEXUS:** O controlador de alertas funciona perfeitamente. Testei todos os 4 tipos de alerta.
Sim, existe um if/else com 4 branches. Sim, vou adicionar mais tipos no futuro.
Mas por enquanto está... funcional.
  `,
  briefing: `
**Missão:** Substitua o if/else por polimorfismo.

A função \`triggerAlert\` tem um if/else para cada tipo de alerta (\`oxygen\`, \`co2\`, \`pressure\`, \`temperature\`).
Crie uma classe base \`Alert\` com método \`trigger()\` e subclasses para cada tipo.
Exporte \`OxygenAlert\`, \`CO2Alert\`, \`PressureAlert\`, \`TemperatureAlert\` — cada uma com seu próprio \`trigger()\`.
  `,
  starterCode: `
function triggerAlert(type, value) {
  if (type === 'oxygen') {
    return \`OXYGEN ALERT: \${value}% — below safe threshold\`;
  } else if (type === 'co2') {
    return \`CO2 ALERT: \${value}ppm — evacuation recommended\`;
  } else if (type === 'pressure') {
    return \`PRESSURE ALERT: \${value}kPa — hull integrity check required\`;
  } else if (type === 'temperature') {
    return \`TEMPERATURE ALERT: \${value}°C — cooling systems engaged\`;
  }
  return 'UNKNOWN ALERT';
}

export { triggerAlert }
  `,
  starterCodeTS: `
function triggerAlert(type: string, value: number): string {
  if (type === 'oxygen') {
    return \`OXYGEN ALERT: \${value}% — below safe threshold\`;
  } else if (type === 'co2') {
    return \`CO2 ALERT: \${value}ppm — evacuation recommended\`;
  } else if (type === 'pressure') {
    return \`PRESSURE ALERT: \${value}kPa — hull integrity check required\`;
  } else if (type === 'temperature') {
    return \`TEMPERATURE ALERT: \${value}°C — cooling systems engaged\`;
  }
  return 'UNKNOWN ALERT';
}

export { triggerAlert }
  `,
  tests: [
    {
      name: 'OxygenAlert.trigger() retorna mensagem de oxigênio',
      fn: ({ OxygenAlert }: any) => {
        if (!OxygenAlert) throw new Error('Exporte a classe OxygenAlert')
        const alert = new OxygenAlert(15)
        if (typeof alert.trigger !== 'function') throw new Error('OxygenAlert deve ter método trigger()')
        const msg = alert.trigger()
        if (!msg.toLowerCase().includes('oxygen')) throw new Error('OxygenAlert.trigger() deve mencionar "oxygen"')
      }
    },
    {
      name: 'CO2Alert.trigger() retorna mensagem de CO2',
      fn: ({ CO2Alert }: any) => {
        if (!CO2Alert) throw new Error('Exporte a classe CO2Alert')
        const alert = new CO2Alert(5000)
        const msg = alert.trigger()
        if (!msg.toLowerCase().includes('co2')) throw new Error('CO2Alert.trigger() deve mencionar "co2"')
      }
    },
    {
      name: 'Cada tipo tem trigger() independente',
      fn: ({ PressureAlert, TemperatureAlert }: any) => {
        if (!PressureAlert) throw new Error('Exporte a classe PressureAlert')
        if (!TemperatureAlert) throw new Error('Exporte a classe TemperatureAlert')
        const p = new PressureAlert(50)
        const t = new TemperatureAlert(95)
        if (p.trigger() === t.trigger()) throw new Error('PressureAlert e TemperatureAlert devem ter mensagens distintas')
      }
    }
  ]
}

export default mission
