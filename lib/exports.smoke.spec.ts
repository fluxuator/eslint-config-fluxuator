/**
 * Smoke test: lint real files with every published entry point.
 *
 * Rule-level specs do not load the exported configs, so a broken plugin registration, a rule that
 * was renamed or removed in a dependency bump, or a type-aware rule leaking into a non-typed config
 * would only surface in consumer repos. Each entry point is imported through the package `exports`
 * map (self-reference), so the map itself is covered too.
 */

import defaultConfig from '@fluxuator/eslint-config'
import a11yConfig from '@fluxuator/eslint-config/a11y'
import { allSupportedFiles, ignores, onlyTypeScriptFiles, prettierConfig } from '@fluxuator/eslint-config/config'
import createJestConfig from '@fluxuator/eslint-config/jest'
import nodeConfig from '@fluxuator/eslint-config/node'
import nodeTypedConfig from '@fluxuator/eslint-config/node/typed'
import prettierEslintConfig from '@fluxuator/eslint-config/prettier'
import reactConfig from '@fluxuator/eslint-config/react'
import reactTypedConfig from '@fluxuator/eslint-config/react/typed'
import reactTestingLibraryConfig from '@fluxuator/eslint-config/react-testing-library'
import vitestConfig from '@fluxuator/eslint-config/vitest'
import { ESLint, Linter } from 'eslint'
import path from 'node:path'

const fixturesDir = path.resolve(import.meta.dirname, '__fixtures__/smoke')
const fixtureFiles = ['module.ts', 'component.tsx', 'component.spec.tsx']

const lintFixtures = (config: Linter.Config[]): Promise<ESLint.LintResult[]> =>
  new ESLint({
    cwd: fixturesDir,
    overrideConfigFile: true,
    overrideConfig: config,
  }).lintFiles(fixtureFiles)

// Fatal messages are parse errors and crashes; regular rule findings are irrelevant here.
const fatalMessages = (results: ESLint.LintResult[]): string[] =>
  results.flatMap(({ filePath, messages }) =>
    messages
      .filter((message) => message.fatal === true || message.message.startsWith('Definition for rule'))
      .map((message) => `${path.basename(filePath)}: ${message.message}`)
  )

describe('published configs - lint smoke test', () => {
  describe('should lint TS, TSX and test files without fatal errors', () => {
    const dataset = [
      { name: '.', config: defaultConfig },
      { name: './node', config: nodeConfig },
      { name: './react', config: reactConfig },
      { name: './node/typed', config: [...nodeConfig, ...nodeTypedConfig] },
      { name: './react/typed', config: [...reactConfig, ...reactTypedConfig] },
      { name: './react + ./a11y', config: [...reactConfig, ...a11yConfig] },
      { name: './node + ./vitest', config: [...nodeConfig, ...vitestConfig] },
      { name: './node + ./jest', config: [...nodeConfig, ...createJestConfig(30)] },
      { name: './react + ./react-testing-library', config: [...reactConfig, ...reactTestingLibraryConfig] },
      { name: './node + ./prettier', config: [...nodeConfig, ...prettierEslintConfig] },
    ]

    it.each(dataset)('$name', async ({ config }) => {
      const results = await lintFixtures(config)

      expect(results).toHaveLength(fixtureFiles.length)
      expect(fatalMessages(results)).toEqual([])
    })
  })

  it('should expose the reusable config pieces when importing ./config', () => {
    expect([allSupportedFiles, ignores, onlyTypeScriptFiles].every(Array.isArray)).toBe(true)
    expect(prettierConfig).toHaveProperty('printWidth', 120)
  })

  it('should set the jest version setting when creating the jest config', () => {
    const [jestConfig] = createJestConfig(30)

    expect(jestConfig.settings).toEqual({
      jest: {
        version: '30',
      },
    })
  })
})
