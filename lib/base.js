import eslintJS from '@eslint/js'
import stylisticPlugin from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'
import importPlugin from 'eslint-plugin-import-x'
import simpleImportSortPlugin from 'eslint-plugin-simple-import-sort'
import unusedImportsPlugin from 'eslint-plugin-unused-imports'
import globals from 'globals'
import tsESLint from 'typescript-eslint'

import fluxuatorPlugin from './plugins/fluxuator.plugin.js'
import nodeRules from './rules/node.rules.js'
import stylisticRules from './rules/stylistic.rules.js'
import typescriptRules from './rules/typescript.rules.js'
import prettierConfig from './prettier.js'
import { allSupportedFiles, ignores, onlyTypeScriptFiles } from './shared.config.js'

/**
 * Builds a base config with the rules that Node.js and React projects share.
 *
 * @param {string} name - config name prefix (e.g. 'nodejs', 'react')
 * @param {import('eslint').Linter.Config} [extra] - plugins, globals and rules to add to the shared ones
 * @param {import('eslint').Linter.Config[]} [presets] - configs to apply before the shared rules
 * @returns {import('eslint').Linter.Config[]} the flattened config array to spread
 */
export const createBaseConfig = (name, extra = {}, presets = []) => [
  {
    name: `${name}/ignores`,
    ignores,
  },
  ...presets,
  {
    name: `${name}/all-files`,

    files: allSupportedFiles,

    plugins: {
      '@stylistic': stylisticPlugin,
      import: importPlugin,
      'simple-import-sort': simpleImportSortPlugin,
      'unused-imports': unusedImportsPlugin,
      ...extra.plugins,
    },

    languageOptions: {
      globals: {
        ...extra.languageOptions?.globals,
        ...globals.node,
      },
      parserOptions: {
        sourceType: 'module',
        ecmaVersion: 'latest',
      },
    },

    rules: {
      ...nodeRules,
      ...extra.rules,
      ...stylisticRules,
    },
  },
  {
    name: `${name}/fluxuator`,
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
      name: `${name}/typescript`,
      files: onlyTypeScriptFiles,
      extends: [eslintJS.configs.recommended, ...tsESLint.configs.recommended],
      // If adding a typescript-eslint version of an existing ESLint rule,
      // make sure to disable the ESLint rule here.
      rules: typescriptRules,
    },
    {
      name: `${name}/typescript/declaration-files`,
      files: ['**/*.d.ts'],
      rules: {
        'unused-imports/no-unused-vars': 'off',
      },
    }
  ),

  // NOTE: Prettier config should always be at the last position!
  ...prettierConfig,
]
