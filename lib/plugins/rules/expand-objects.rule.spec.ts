import { Linter } from 'eslint'
import { format } from 'prettier'
import tseslint from 'typescript-eslint'

import plugin from '../fluxuator.plugin.js'

const config = {
  files: ['**/*.ts'],
  languageOptions: { parser: tseslint.parser },
  plugins: { fluxuator: plugin },
  rules: { 'fluxuator/expand-objects': 'warn' },
} satisfies Linter.Config

const lintAndFormat = async (code: string) => {
  const { output } = new Linter().verifyAndFix(code, config, { filename: 'file.ts' })

  return format(output, {
    parser: 'typescript',
    semi: false,
    singleQuote: true,
  })
}

describe('expand-objects with Prettier', () => {
  it('should put each property on its own line and stay stable on the next run', async () => {
    const expected = `const config = {
  jsx: {
    runtime: 'automatic',
    importSource: 'preact',
  },
}
`
    const formatted = await lintAndFormat("const config = { jsx: { runtime: 'automatic', importSource: 'preact' } }")

    expect(formatted).toBe(expected)
    await expect(lintAndFormat(formatted)).resolves.toBe(expected)
    expect(new Linter().verify(formatted, config, { filename: 'file.ts' })).toEqual([])
  })
})
