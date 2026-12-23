import nodeConfig from '@fluxuator/eslint-config/node'
import typedNodeConfig from '@fluxuator/eslint-config/node/typed'
import reactConfig from '@fluxuator/eslint-config/react'
import typedReactConfig from '@fluxuator/eslint-config/react/typed'
import { ESLint, Linter } from 'eslint'
import assert from 'node:assert/strict'

async function getParserOptions(config: Linter.Config[], filePath: string) {
  const eslint = new ESLint({
    overrideConfig: config,
    overrideConfigFile: true,
  })

  const resolvedConfig = await eslint.calculateConfigForFile(filePath)

  assert.ok(resolvedConfig, `Expected an ESLint config for ${filePath}`)

  return resolvedConfig.languageOptions.parserOptions
}

async function lintTypeScriptWithoutTsconfig(config: Linter.Config[]) {
  const eslint = new ESLint({
    overrideConfig: config,
    overrideConfigFile: true,
  })

  return eslint.lintText('export const promise = Promise.resolve()', { filePath: 'src/example.ts' })
}

describe.each([
  ['node', nodeConfig],
  ['react', reactConfig],
])('%s base config', (_name, config) => {
  it('does not enable the TypeScript project service', async () => {
    await expect(getParserOptions(config, 'src/example.ts')).resolves.not.toHaveProperty('projectService')
  })

  it('lints a TypeScript file that is not part of a tsconfig project', async () => {
    const [result] = await lintTypeScriptWithoutTsconfig(config)

    expect(result.fatalErrorCount).toBe(0)
  })
})

describe.each([
  ['node', typedNodeConfig],
  ['react', typedReactConfig],
])('%s typed add-on', (_name, config) => {
  it('enables the TypeScript project service', async () => {
    await expect(getParserOptions(config, 'src/example.ts')).resolves.toHaveProperty('projectService', true)
  })
})
