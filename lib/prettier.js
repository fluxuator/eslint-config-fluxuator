import prettierRecommendedConfig from 'eslint-plugin-prettier/recommended'

import { allSupportedFiles, sharedPrettierConfig } from './shared.config.js'

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    name: 'prettier/recommended',
    ...prettierRecommendedConfig,
  },
  {
    name: 'prettier/overrides',
    files: allSupportedFiles,
    rules: {
      'prettier/prettier': ['warn', sharedPrettierConfig],
      // This rule is more advanced than the Prettier one and should be added after `prettier/prettier`
      '@stylistic/quotes': ['warn', 'single', { avoidEscape: true }],
      '@stylistic/indent': 'off',

      // Despite that this rule is recommended to disable, it's still useful to have it enabled.
      // So far I haven't noticed any issues described here https://github.com/prettier/eslint-plugin-prettier/issues/65
      'arrow-body-style': ['warn', 'as-needed'],

      // This rule still can be used just fine with Prettier
      // as long as you don’t use the "multi-line" or "multi-or-nest" option.
      // Option 'all' is fine.
      // https://github.com/prettier/eslint-config-prettier?tab=readme-ov-file#curly
      curly: ['warn', 'all'],
    },
  },
]

export default config
