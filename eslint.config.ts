import { defineConfig } from 'eslint/config'

import nodeConfig from './lib/node.js'
import vitestConfig from './lib/vitest.js'

export default defineConfig({ name: 'repository/ignores', ignores: ['public/'] }, ...nodeConfig, ...vitestConfig)
