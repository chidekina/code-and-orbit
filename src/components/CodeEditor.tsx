import Editor from '@monaco-editor/react'

interface Props {
  code: string
  language: 'javascript' | 'typescript'
  onChange: (value: string) => void
}

export default function CodeEditor({ code, language, onChange }: Props) {
  return (
    <Editor
      height="100%"
      language={language}
      value={code}
      onChange={v => onChange(v ?? '')}
      theme="vs-dark"
      options={{
        fontSize: 14,
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        tabSize: 2,
        wordWrap: 'on',
        fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
        padding: { top: 12 },
      }}
    />
  )
}
