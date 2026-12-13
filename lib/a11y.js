import jsxA11yX from 'eslint-plugin-jsx-a11y-x'

import a11yRules from './rules/a11y.rules.js'
import { allSupportedFiles } from './shared.config.js'

/** @type {import('eslint').Linter.Config[]} */
const config = [
  // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y-x
  {
    files: allSupportedFiles,
    ...jsxA11yX.configs.recommended,
    rules: {
      ...jsxA11yX.configs.recommended.rules,
      ...a11yRules,
    },
  },
]

export default config
