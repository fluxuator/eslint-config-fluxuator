import jsxA11y from 'eslint-plugin-jsx-a11y-x'

import a11yRules from './rules/a11y.rules.js'
import { allSupportedFiles } from './shared.config.js'

// The plugin's recommended preset uses `jsx-a11y-x/*` keys. Register the plugin
// under `jsx-a11y` (so `jsx-a11y/*` disable comments keep working) and remap the
// preset keys to that prefix. Rules from the preset stay enabled unless
// a11y.rules.js sets them otherwise.
const recommendedRules = Object.fromEntries(
  Object.entries(jsxA11y.configs.recommended.rules ?? {}).map(([key, value]) => [
    key.replace(/^jsx-a11y-x\//, 'jsx-a11y/'),
    value,
  ])
)

/** @type {import('eslint').Linter.Config[]} */
const config = [
  // https://github.com/es-tooling/eslint-plugin-jsx-a11y-x
  {
    name: 'a11y',
    files: allSupportedFiles,
    plugins: { 'jsx-a11y': jsxA11y },
    languageOptions: jsxA11y.configs.recommended.languageOptions,
    rules: {
      ...recommendedRules,
      ...a11yRules,
    },
  },
]

export default config
