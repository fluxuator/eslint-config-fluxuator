import jsxA11y from 'eslint-plugin-jsx-a11y'

import a11yRules from './rules/a11y.rules.js'
import { allSupportedFiles } from './shared.config.js'

/** @type {import('eslint').Linter.Config[]} */
const config = [
  // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y
  {
    files: allSupportedFiles,
    ...jsxA11y.flatConfigs.recommended,
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      ...a11yRules,
    },
  },
]

export default config
