import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'comm-02',
  module: 5,
  type: 'refactor',
  title: 'Algoritmo Variável',
  system: 'Sistema de Comunicação',
  narrative: `
**NEXUS:** O compressor de mensagens tem 3 algoritmos hardcoded num if/else.
Quando precisei testar apenas um algoritmo, tive que comentar os outros.
Isso não é... sustentável.
  `,
  briefing: `
**Missão:** Aplique o Strategy pattern.

A classe \`MessageCompressor\` tem o algoritmo de compressão hardcoded.
Refatore para que o algoritmo seja injetável — \`MessageCompressor\` recebe uma estratégia no construtor.
Exporte também \`RLEStrategy\`, \`HuffmanStrategy\` como estratégias concretas (podem ser simples mocks).
  `,
  starterCode: `
class MessageCompressor {
  constructor(algorithm) {
    this.algorithm = algorithm;
  }
  compress(data) {
    if (this.algorithm === 'rle') {
      return 'RLE:' + data.replace(/(.)\\1+/g, (m, c) => c + m.length);
    } else if (this.algorithm === 'huffman') {
      return 'HUFF:' + data.split('').reverse().join('');
    }
    return data;
  }
}

export { MessageCompressor }
  `,
  starterCodeTS: `
class MessageCompressor {
  private algorithm: string;
  constructor(algorithm: string) {
    this.algorithm = algorithm;
  }
  compress(data: string): string {
    if (this.algorithm === 'rle') {
      return 'RLE:' + data.replace(/(.)\\1+/g, (m, c) => c + m.length);
    } else if (this.algorithm === 'huffman') {
      return 'HUFF:' + data.split('').reverse().join('');
    }
    return data;
  }
}

export { MessageCompressor }
  `,
  tests: [
    {
      name: 'MessageCompressor aceita estratégia injetada',
      fn: ({ MessageCompressor }: any) => {
        if (!MessageCompressor) throw new Error('MessageCompressor não exportado')
        const mockStrategy = { compress: (d: string) => 'MOCK:' + d }
        const c = new MessageCompressor(mockStrategy)
        const result = c.compress('hello')
        if (result !== 'MOCK:hello') throw new Error(`Esperado "MOCK:hello", recebido "${result}"`)
      }
    },
    {
      name: 'RLEStrategy existe e tem compress()',
      fn: ({ RLEStrategy }: any) => {
        if (!RLEStrategy) throw new Error('Exporte RLEStrategy')
        const s = new RLEStrategy()
        if (typeof s.compress !== 'function') throw new Error('RLEStrategy deve ter compress()')
      }
    },
    {
      name: 'HuffmanStrategy existe e tem compress()',
      fn: ({ HuffmanStrategy }: any) => {
        if (!HuffmanStrategy) throw new Error('Exporte HuffmanStrategy')
        const s = new HuffmanStrategy()
        if (typeof s.compress !== 'function') throw new Error('HuffmanStrategy deve ter compress()')
      }
    }
  ]
}

export default mission
