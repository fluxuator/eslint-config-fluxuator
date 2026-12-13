import eslintJS from '@eslint/js'
import reactPlugin from '@eslint-react/eslint-plugin'
import stylisticPlugin from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'
import importX from 'eslint-plugin-import-x'
import reactHooks from 'eslint-plugin-react-hooks'
import simpleImportSortPlugin from 'eslint-plugin-simple-import-sort'
import unusedImports from 'eslint-plugin-unused-imports'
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
// `react/*` keys in react.rules.js resolve) and remap the preset's rule keys to
// the `react` prefix. Hook rules that eslint-plugin-react-hooks already reports
// are dropped so each hook violation is reported once.
const reactRecommended = reactPlugin.configs.recommended
const reactHookRuleNames = new Set(
  Object.keys(reactHooks.configs.recommended.rules).map((key) => key.replace(/^react-hooks\//, ''))
)
const reactRecommendedRules = Object.fromEntries(
  Object.entries(reactRecommended.rules ?? {})
    .map(([key, value]) => [key.replace(/^@eslint-react\//, ''), value])
    .filter(([name]) => !reactHookRuleNames.has(name))
    .map(([name, value]) => [`react/${name}`, value])
)

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    name: 'react/ignores',
    ignores,
  },
  // https://eslint-react.xyz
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
      'react-hooks': reactHooks,
      'import-x': importX,
      'simple-import-sort': simpleImportSortPlugin,
      'unused-imports': unusedImports,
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
      ...reactHooks.configs.recommended.rules,
      ...nodeRules,
      ...reactRules,
      ...stylisticRules,
    },
  },
  {
    name: 'react/typescript/fluxuator',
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
