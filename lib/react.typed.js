import reactPlugin from '@eslint-react/eslint-plugin'

import { onlyTypeScriptFiles } from './shared.config.js'
import { createTypedConfig } from './typed.js'

/** @type {import('eslint').Linter.Config[]} */
const config = [
  ...createTypedConfig('react'),
  {
    name: 'react/typescript/typed-rules',
    files: onlyTypeScriptFiles,
    plugins: { react: reactPlugin },
    rules: {
      // Type-aware @eslint-react rule. It cannot run without type information,
      // so it lives here instead of the base react rules.
      'react/no-unused-props': 'warn',
    },
  },
]

export default config
