import vitest from '@vitest/eslint-plugin'

import vitestRules from './rules/vitest.rules.js'
import { testFiles } from './shared.config.js'

// https://github.com/vitest-dev/eslint-plugin-vitest
/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    name: 'vitest',

    files: testFiles,
    plugins: {
      vitest,
    },
    languageOptions: {
      ...vitest.configs.env.languageOptions,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      ...vitestRules,
    },
  },
]
