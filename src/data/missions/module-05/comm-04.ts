import type { Mission } from '../../../types/mission'

const mission: Mission = {
  id: 'comm-04',
  module: 5,
  type: 'refactor',
  title: 'Camadas de Protocolo',
  system: 'Sistema de Comunicação',
  narrative: `
**NEXUS:** Para adicionar criptografia e compressão às mensagens, criei subclasses:
\`EncryptedChannel\`, \`CompressedChannel\`, \`EncryptedCompressedChannel\`.
Com 3 features, já são 7 combinações possíveis. Com 4 features serão 15.
Não estou vendo um problema aqui.
  `,
  briefing: `
**Missão:** Aplique o Decorator pattern.

Em vez de subclasses para cada combinação, crie decoradores que envolvem um canal base.
Implemente \`EncryptionDecorator\` e \`CompressionDecorator\`, ambos recebendo um canal no construtor e adicionando comportamento ao \`send()\`.
Os testes verificarão que decoradores podem ser compostos livremente.
  `,
  starterCode: `
class BaseChannel {
  send(message) {
    return message;
  }
}

// TODO: implemente EncryptionDecorator e CompressionDecorator
// Ambos devem receber um canal no construtor e ter send(message)
// EncryptionDecorator: prefixe com "ENC:"
// CompressionDecorator: prefixe com "ZIP:"

export { BaseChannel }
  `,
  starterCodeTS: `
interface Channel {
  send(message: string): string;
}

class BaseChannel implements Channel {
  send(message: string): string {
    return message;
  }
}

// TODO: implemente EncryptionDecorator e CompressionDecorator
// Ambos devem receber um Channel no construtor e ter send(message)
// EncryptionDecorator: prefixe com "ENC:"
// CompressionDecorator: prefixe com "ZIP:"

export { BaseChannel }
  `,
  tests: [
    {
      name: 'EncryptionDecorator adiciona "ENC:" ao send()',
      fn: ({ BaseChannel, EncryptionDecorator }: any) => {
        if (!EncryptionDecorator) throw new Error('Exporte EncryptionDecorator')
        const ch = new EncryptionDecorator(new BaseChannel())
        const result = ch.send('hello')
        if (!result.startsWith('ENC:')) throw new Error(`Esperado início "ENC:", recebido "${result}"`)
      }
    },
    {
      name: 'CompressionDecorator adiciona "ZIP:" ao send()',
      fn: ({ BaseChannel, CompressionDecorator }: any) => {
        if (!CompressionDecorator) throw new Error('Exporte CompressionDecorator')
        const ch = new CompressionDecorator(new BaseChannel())
        const result = ch.send('hello')
        if (!result.startsWith('ZIP:')) throw new Error(`Esperado início "ZIP:", recebido "${result}"`)
      }
    },
    {
      name: 'Decoradores podem ser compostos',
      fn: ({ BaseChannel, EncryptionDecorator, CompressionDecorator }: any) => {
        const ch = new EncryptionDecorator(new CompressionDecorator(new BaseChannel()))
        const result = ch.send('hello')
        if (!result.includes('ENC:') || !result.includes('ZIP:')) {
          throw new Error(`Composição deve incluir "ENC:" e "ZIP:", recebido "${result}"`)
        }
      }
    }
  ]
}

export default mission
