import { ESLint } from 'eslint'
import defaultConfig from 'eslint-config-fluxuator'
import a11y from 'eslint-config-fluxuator/a11y'
import sharedConfig, {
  allSupportedFiles,
  ignores,
  onlyTypeScriptFiles,
  prettierConfig,
} from 'eslint-config-fluxuator/config'
import jest from 'eslint-config-fluxuator/jest'
import node from 'eslint-config-fluxuator/node'
import prettier from 'eslint-config-fluxuator/prettier'
import react from 'eslint-config-fluxuator/react'
import reactTestingLibrary from 'eslint-config-fluxuator/react-testing-library'
import vitest from 'eslint-config-fluxuator/vitest'

it.each([
  { config: defaultConfig, file: 'component.tsx', source: 'export const element = <main />' },
  { config: [...react, ...a11y], file: 'component.tsx', source: 'export const element = <button />' },
  { config: [...node, ...prettier], file: 'module.ts', source: 'export const port: number = 3000' },
  { config: [...node, ...jest(30)], file: 'example.spec.ts', source: "it('works', () => expect(1).toBe(1))" },
  { config: [...node, ...vitest], file: 'example.spec.ts', source: "it('works', () => expect(1).toBe(1))" },
  { config: [...react, ...reactTestingLibrary], file: 'component.spec.tsx', source: 'export const element = <main />' },
])('lints $file through the published configs', async ({ config, file, source }) => {
  const eslint = new ESLint({ overrideConfigFile: true, overrideConfig: config })
  const [result] = await eslint.lintText(source, { filePath: file })

  expect(result.fatalErrorCount).toBe(0)
  expect(result.messages.filter(({ message }) => message.startsWith('Definition for rule'))).toEqual([])
})

it('exposes shared settings and the consumer Jest version', () => {
  expect([allSupportedFiles, ignores, onlyTypeScriptFiles].every(Array.isArray)).toBe(true)
  expect(sharedConfig).toEqual({
    allSupportedFiles,
    ignores,
    onlyTypeScriptFiles,
    prettierConfig,
    testFiles: expect.any(Array),
  })
  expect(prettierConfig.semi).toBe(false)
  expect(jest(30)[0].settings).toHaveProperty('jest.version', '30')
})
