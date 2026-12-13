import eslintJS from '@eslint/js'
import reactPlugin from '@eslint-react/eslint-plugin'
import stylisticPlugin from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'
import importPlugin from 'eslint-plugin-import-x'
import reactHooksPlugin from 'eslint-plugin-react-hooks'
import simpleImportSortPlugin from 'eslint-plugin-simple-import-sort'
import unusedImportsPlugin from 'eslint-plugin-unused-imports'
import globals from 'globals'
import tsESLint from 'typescript-eslint'

import fluxuatorPlugin from './plugins/fluxuator.plugin.js'
import nodeRules from './rules/node.rules.js'
import reactRules from './rules/react.rules.js'
import stylisticRules from './rules/stylistic.rules.js'
import typescriptRules from './rules/typescript.rules.js'
import prettierConfig from './prettier.js'
import { allSupportedFiles, ignores, onlyTypeScriptFiles } from './shared.config.js'

// The recommended preset registers the plugin under the `@eslint-react` key with
// `@eslint-react/*` rule keys. We register the plugin under `react` (so the
// `react/*` keys in react.rules.js resolve), so remap the preset's rule keys to
// the `react` prefix to keep a single registration and avoid double-reporting.
const reactRecommended = reactPlugin.configs.recommended
const reactRecommendedRules = Object.fromEntries(
  Object.entries(reactRecommended.rules ?? {}).map(([key, value]) => [key.replace(/^@eslint-react\//, 'react/'), value])
)

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    name: 'react/ignores',
    ignores,
  },
  // https://github.com/Rel1cx/eslint-react
  {
    name: 'react/recommended',

    files: allSupportedFiles,
    plugins: { react: reactPlugin },
    settings: reactRecommended.settings,
    rules: reactRecommendedRules,
  },
  {
    name: 'react/all-files',

    files: allSupportedFiles,

    plugins: {
      '@stylistic': stylisticPlugin,
      react: reactPlugin,
      // The plugin's `configs.flat` typing does not match ESLint's Plugin type (runtime shape is fine)
      'react-hooks': /** @type {import('eslint').ESLint.Plugin} */ (reactHooksPlugin),
      import: importPlugin,
      'simple-import-sort': simpleImportSortPlugin,
      'unused-imports': unusedImportsPlugin,
    },

    languageOptions: {
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
        ...globals.es2015, // es6
        ...globals.node,
      },
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
    },

    rules: {
      ...reactHooksPlugin.configs.recommended.rules,
      ...nodeRules,
      ...reactRules,
      ...stylisticRules,
    },
  },
  {
    name: 'nodejs/typescript/fluxuator',
    files: allSupportedFiles,
    plugins: {
      fluxuator: fluxuatorPlugin,
    },
    rules: {
      'fluxuator/no-class-comparison': 'error',
    },
  },
  // TypeScript configs
  ...defineConfig(
    {
      name: 'react/typescript',

      files: onlyTypeScriptFiles,
      extends: [eslintJS.configs.recommended, ...tsESLint.configs.recommended],
      // If adding a typescript-eslint version of an existing ESLint rule,
      // make sure to disable the ESLint rule here.
      rules: typescriptRules,
    },
    {
      name: 'react/typescript/declaration-files',

      files: ['**/*.d.ts'],
      rules: {
        'unused-imports/no-unused-vars': 'off',
      },
    }
  ),

  // NOTE: Prettier config should always be at the last position!
  ...prettierConfig,
]

export default config
