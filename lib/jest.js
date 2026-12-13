import jestPlugin from 'eslint-plugin-jest'

import jestRules from './rules/jest.rules.js'
import { testFiles } from './shared.config.js'

/**
 * @param {number|string} version
 * @returns {import('eslint').Linter.Config[]}
 */
export default function (version) {
  return [
    {
      name: 'jest',
      files: testFiles,
      ...jestPlugin.configs['flat/recommended'],
      settings: {
        jest: {
          version: version.toString(),
        },
      },
      rules: {
        ...jestPlugin.configs['flat/recommended'].rules,
        ...jestRules,
      },
    },
  ]
}
