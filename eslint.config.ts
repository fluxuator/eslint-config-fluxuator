import { defineConfig } from 'eslint/config'

import nodeConfig from './lib/node.js'
import nodeTypedConfig from './lib/node.typed.js'
import vitestConfig from './lib/vitest.js'

export default defineConfig(...nodeConfig, ...nodeTypedConfig, ...vitestConfig, {
  name: 'own-config',
  // Smoke-test fixtures have their own minimal tsconfig and are linted by lib/exports.smoke.spec.ts
  ignores: ['public/', 'lib/__fixtures__/smoke/', 'lib/**/*.d.ts'],
})
