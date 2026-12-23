import reactPlugin from '@eslint-react/eslint-plugin'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import globals from 'globals'

import reactRules from './rules/react.rules.js'
import { createBaseConfig } from './base.js'
import { allSupportedFiles } from './shared.config.js'

// The recommended preset registers the plugin under the `@eslint-react` key with
// `@eslint-react/*` rule keys. We register the plugin under `react` (so the
// `react/*` keys in react.rules.js resolve), so remap the preset's rule keys to
// the `react` prefix to keep a single registration and avoid double-reporting.
const reactRecommended = reactPlugin.configs.recommended
const reactRecommendedRules = Object.fromEntries(
  Object.entries(reactRecommended.rules ?? {}).map(([key, value]) => [key.replace(/^@eslint-react\//, 'react/'), value])
)

// https://github.com/Rel1cx/eslint-react
/** @type {import('eslint').Linter.Config} */
const reactPreset = {
  name: 'react/recommended',

  files: allSupportedFiles,
  plugins: { react: reactPlugin },
  settings: reactRecommended.settings,
  rules: reactRecommendedRules,
}

/** @type {import('eslint').Linter.Config} */
const reactExtra = {
  plugins: {
    react: reactPlugin,
    // The plugin's `configs.flat` typing does not match ESLint's Plugin type (runtime shape is fine)
    'react-hooks': /** @type {import('eslint').ESLint.Plugin} */ (reactHooksPlugin),
  },
  languageOptions: {
    globals: {
      ...globals.serviceworker,
      ...globals.browser,
      ...globals.es2015, // es6
    },
  },
  rules: {
    ...reactHooksPlugin.configs.recommended.rules,
    ...reactRules,
  },
}

/** @type {import('eslint').Linter.Config[]} */
const config = createBaseConfig('react', reactExtra, [reactPreset])

export default config
