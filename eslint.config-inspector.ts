import { defineConfig } from 'eslint/config'

import a11yConfig from './lib/a11y.js'
import jestConfig from './lib/jest.js'
import nodeConfig from './lib/node.js'
import prettierConfig from './lib/prettier.js'
import reactConfig from './lib/react.js'
import reactTestingLibraryConfig from './lib/react-testing-library.js'
import vitestConfig from './lib/vitest.js'

export default defineConfig(
  { name: 'inspector/ignores', ignores: ['public/'] },
  ...nodeConfig,
  ...reactConfig,
  ...jestConfig(30),
  ...vitestConfig,
  ...reactTestingLibraryConfig,
  ...a11yConfig,
  ...prettierConfig
)
