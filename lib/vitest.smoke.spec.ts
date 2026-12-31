import { ESLint } from 'eslint'

import vitestConfig from './vitest.js'

const code = `import { describe, it } from 'vitest'
import Foo from './foo.js'

describe(Foo, () => {
  it('renders', () => {})
})

describe('Foo', () => {
  it('renders', () => {})
})
`

async function lintTitles(filePath: string) {
  const eslint = new ESLint({
    overrideConfig: vitestConfig,
    overrideConfigFile: true,
  })
  const [result] = await eslint.lintText(code, { filePath })

  return result.messages.filter((message) => message.ruleId === 'vitest/prefer-describe-function-title')
}

describe('vitest/prefer-describe-function-title', () => {
  it('reports string titles naming an imported value in .spec.ts files', async () => {
    await expect(lintTitles('src/example.spec.ts')).resolves.toHaveLength(1)
  })

  it('does not report in .spec.tsx files, where React memo/forwardRef titles are flagged', async () => {
    await expect(lintTitles('src/example.spec.tsx')).resolves.toHaveLength(0)
  })
})
