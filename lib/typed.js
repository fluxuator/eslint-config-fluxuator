import { defineConfig } from 'eslint/config'
import tsESLint from 'typescript-eslint'

import { typeAwareRules } from './rules/typescript.rules.js'
import { onlyTypeScriptFiles } from './shared.config.js'

/**
 * Builds an opt-in, type-aware add-on config. Spread it AFTER the matching base
 * config (`./node` or `./react`) to enable rules that require TypeScript type
 * information. It uses TypeScript's project service, so do not also configure
 * `parserOptions.project`.
 *
 * @param {string} name - config name prefix (e.g. 'nodejs', 'react')
 * @returns {import('eslint').Linter.Config[]} the flattened config array to spread
 */
export const createTypedConfig = (name) =>
  defineConfig({
    name: `${name}/typescript/typed`,
    files: onlyTypeScriptFiles,
    extends: [...tsESLint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: true,
      },
    },
    rules: typeAwareRules,
  })
