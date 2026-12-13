import testingLibrary from 'eslint-plugin-testing-library'

import testingLibraryRules from './rules/testing-library.rules.js'
import { testFiles } from './shared.config.js'

/** @type {import('eslint').Linter.Config[]} */
const config = [
  // https://github.com/testing-library/eslint-plugin-testing-library
  {
    name: 'testing-library',
    files: testFiles,
    ...testingLibrary.configs['flat/react'],
    rules: {
      ...testingLibrary.configs['flat/react'].rules,
      ...testingLibraryRules,
    },
  },
]

export default config
