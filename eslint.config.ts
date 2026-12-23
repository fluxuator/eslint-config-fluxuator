import { defineConfig } from 'eslint/config'

import nodeConfig from './lib/node.js'
import nodeTypedConfig from './lib/node.typed.js'
import { allSupportedFiles, onlyTypeScriptFiles } from './lib/shared.config.js'
import vitestConfig from './lib/vitest.js'

export default defineConfig(
  ...nodeConfig,
  ...nodeTypedConfig,
  ...vitestConfig,
  {
    name: 'own-config/ignores',
    // Smoke-test fixtures have their own minimal tsconfig and are linted by lib/exports.smoke.spec.ts
    ignores: ['public/', 'lib/__fixtures__/smoke/', 'lib/**/*.d.ts'],
  },
  {
    name: 'own-config/rules',
    files: allSupportedFiles,
    rules: {
      'fluxuator/expand-objects': 'warn',
    },
  },
  {
    name: 'own-config/typescript-rules',
    files: onlyTypeScriptFiles,
    rules: {
      // Prefer `satisfies` or a type annotation to a cast, which hides wrong and missing properties
      '@typescript-eslint/consistent-type-assertions': [
        'warn',
        {
          assertionStyle: 'as',
          objectLiteralTypeAssertions: 'never',
          arrayLiteralTypeAssertions: 'never',
        },
      ],
    },
  }
)
