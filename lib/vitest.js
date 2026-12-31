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
  {
    // prefer-describe-function-title flags describe(Component) for React memo/forwardRef/lazy
    // values, which are callable in types but not functions at runtime. Skip JSX test files.
    name: 'vitest/jsx-tests',

    files: ['**/__tests__/**/*.{jsx,tsx}', '**/*.{spec,test}.{jsx,tsx}'],
    rules: {
      'vitest/prefer-describe-function-title': 'off',
    },
  },
]
