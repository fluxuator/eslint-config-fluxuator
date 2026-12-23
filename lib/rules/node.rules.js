import restrictedGlobals from 'confusing-browser-globals'

/**
 * This file contains the basic ESLint rules
 */
/** @type {import('eslint').Linter.RulesRecord} */
export default {
  // http://eslint.org/docs/rules/
  'array-callback-return': 'warn',
  'default-case': ['warn', { commentPattern: '^no default$' }],
  '@stylistic/dot-location': ['warn', 'property'],
  eqeqeq: ['warn', 'smart'],
  '@stylistic/new-parens': 'warn',
  'no-array-constructor': 'warn',
  'no-caller': 'warn',
  'no-console': 'error',
  'no-cond-assign': ['warn', 'except-parens'],
  'no-const-assign': 'warn',
  'no-control-regex': 'warn',
  'no-delete-var': 'warn',
  'no-dupe-args': 'warn',
  'no-dupe-class-members': 'warn',
  'no-dupe-keys': 'warn',
  'no-duplicate-case': 'warn',
  'no-empty-character-class': 'warn',
  'no-empty-pattern': 'warn',
  'no-eval': 'warn',
  'no-ex-assign': 'warn',
  'no-extend-native': 'warn',
  'no-extra-bind': 'warn',
  'no-extra-label': 'warn',
  'no-fallthrough': 'off',
  'no-func-assign': 'warn',
  'no-implied-eval': 'warn',
  'no-invalid-regexp': 'warn',
  'no-iterator': 'warn',
  'no-label-var': 'warn',
  'no-labels': ['warn', { allowLoop: true, allowSwitch: false }],
  'no-lone-blocks': 'warn',
  'no-loop-func': 'warn',
  '@stylistic/no-mixed-operators': [
    'warn',
    {
      groups: [
        ['&', '|', '^', '~', '<<', '>>', '>>>'],
        ['==', '!=', '===', '!==', '>', '>=', '<', '<='],
        ['&&', '||'],
        ['in', 'instanceof'],
      ],
      allowSamePrecedence: false,
    },
  ],
  'no-multi-str': 'warn',
  'no-global-assign': 'warn',
  'no-unsafe-negation': 'warn',
  'no-new-func': 'warn',
  'no-object-constructor': 'warn',
  'no-new-native-nonconstructor': 'warn',
  'no-new-wrappers': 'warn',
  'no-obj-calls': 'warn',
  'no-octal': 'warn',
  'no-octal-escape': 'warn',
  'no-redeclare': 'warn',
  'no-regex-spaces': 'warn',
  'no-restricted-syntax': ['warn', 'WithStatement'],
  'no-script-url': 'warn',
  'no-self-assign': 'warn',
  'no-self-compare': 'warn',
  'no-sequences': 'warn',
  'no-shadow-restricted-names': 'warn',
  'no-sparse-arrays': 'warn',
  'no-template-curly-in-string': 'warn',
  'no-this-before-super': 'warn',
  'no-throw-literal': 'warn',
  'no-undef': 'error',
  'no-restricted-globals': /** @type {import('eslint').Linter.RuleEntry} */ (['error', ...restrictedGlobals]),
  'no-unreachable': 'warn',
  'no-unused-expressions': [
    'error',
    {
      allowShortCircuit: true,
      allowTernary: true,
      allowTaggedTemplates: true,
    },
  ],
  'no-unused-labels': 'warn',
  'no-unused-private-class-members': 'warn',

  // Disallow Unused Variables
  // https://eslint.org/docs/rules/no-unused-vars#options
  'no-unused-vars': 'off', // disabled in favor of "unused-imports/no-unused-vars"

  // Find and remove unused es6 module imports.
  // https://github.com/sweepline/eslint-plugin-unused-imports
  'unused-imports/no-unused-imports': 'warn',
  'unused-imports/no-unused-vars': [
    'warn',
    {
      vars: 'all',
      args: 'none',
      ignoreRestSiblings: true,
      varsIgnorePattern: '^(jsx$|_)',
      argsIgnorePattern: '^_',
      caughtErrors: 'all',
      caughtErrorsIgnorePattern: '^_',
    },
  ],

  // named import from lodash leads to a large bundle size. Tree shaking is not possible.
  // https://eslint.org/docs/latest/rules/no-restricted-imports
  'no-restricted-imports': [
    'error',
    {
      paths: [
        {
          name: 'lodash',
          message: "Please use `import XXX from 'lodash/XXX'` instead.",
        },
      ],
    },
  ],

  'no-use-before-define': [
    'warn',
    {
      functions: false,
      classes: false,
      variables: false,
    },
  ],
  'no-useless-computed-key': 'warn',

  // Disallow unnecessary concatenation of strings
  // https://eslint.org/docs/rules/no-useless-concat
  'no-useless-concat': 'warn',
  'no-useless-return': 'warn',

  // Disallow returning values from Promise executor functions
  // https://eslint.org/docs/latest/rules/no-promise-executor-return
  'no-promise-executor-return': 'warn',

  // Disallow `else` blocks after `return` in `if` blocks
  // https://eslint.org/docs/latest/rules/no-else-return
  'no-else-return': ['warn', { allowElseIf: true }],

  // Disallow `if` statements as the only statement in `else` blocks
  // https://eslint.org/docs/latest/rules/no-lonely-if
  'no-lonely-if': 'warn',
  'no-useless-constructor': 'warn',
  'no-useless-escape': 'warn',
  'no-useless-rename': [
    'warn',
    {
      ignoreDestructuring: false,
      ignoreImport: false,
      ignoreExport: false,
    },
  ],

  'no-with': 'warn',
  '@stylistic/no-whitespace-before-property': 'warn',
  'require-yield': 'warn',
  '@stylistic/rest-spread-spacing': ['warn', 'never'],

  // require or disallow strict mode directives (strict)
  // https://eslint.org/docs/rules/strict
  strict: 'warn',

  'unicode-bom': ['warn', 'never'],
  'use-isnan': 'warn',
  'valid-typeof': 'warn',
  'no-restricted-properties': [
    'error',
    {
      object: 'require',
      property: 'ensure',
      message:
        'Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting',
    },
    {
      object: 'System',
      property: 'import',
      message:
        'Please use import() instead. More info: https://facebook.github.io/create-react-app/docs/code-splitting',
    },
  ],
  'getter-return': 'warn',

  // https://github.com/un-ts/eslint-plugin-import-x/tree/master/docs/rules
  'import/first': 'error',
  'import/newline-after-import': 'error',
  'import/no-amd': 'error',

  // Reports if a module's default export is unnamed.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-anonymous-default-export.md
  'import/no-anonymous-default-export': [
    'warn',
    {
      allowArray: true,
      allowArrowFunction: true,
      allowAnonymousClass: false,
      allowAnonymousFunction: true,
      allowCallExpression: true,
      allowLiteral: false,
      allowObject: true,
    },
  ],

  // Reports if a resolved path is imported more than once.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-duplicates.md#inline-type-imports
  'import/no-duplicates': ['warn', { 'prefer-inline': true }],

  'import/no-webpack-loader-syntax': 'error',

  // Enforce consistent linebreak style for operators
  // https://eslint.org/docs/rules/operator-linebreak
  '@stylistic/operator-linebreak': [
    'warn',
    'after',
    {
      overrides: {
        '?': 'before',
        ':': 'before',
      },
    },
  ],

  // Require Following Curly Brace Conventions
  // https://eslint.org/docs/rules/curly
  curly: 'warn',

  // Require Brace Style
  // https://eslint.org/docs/rules/brace-style
  '@stylistic/brace-style': 'warn',

  '@stylistic/max-len': [
    'warn',
    {
      code: 120,
      tabWidth: 2,
      ignoreComments: true,
      ignoreTrailingComments: true,
      ignoreUrls: true,
    },
  ],

  '@stylistic/no-multiple-empty-lines': ['warn', { max: 1, maxEOF: 1 }],

  'arrow-body-style': ['warn', 'as-needed'],

  // Require parentheses around arrow function arguments
  // https://eslint.style/rules/arrow-parens
  '@stylistic/arrow-parens': 'warn',

  '@stylistic/quotes': ['warn', 'single', { avoidEscape: true }],

  'no-debugger': 'error',

  '@stylistic/function-paren-newline': ['warn', 'consistent'],

  '@stylistic/object-curly-newline': ['warn', { consistent: true }],

  // Require or disallow trailing commas
  // https://eslint.style/rules/comma-dangle
  '@stylistic/comma-dangle': [
    'warn',
    {
      arrays: 'always-multiline',
      objects: 'always-multiline',
      imports: 'always-multiline',
      exports: 'always-multiline',
      functions: 'never',
    },
  ],
  '@stylistic/padded-blocks': ['warn', 'never'],

  'prefer-template': 'warn',

  '@stylistic/template-curly-spacing': ['warn', 'never'],

  'no-param-reassign': ['warn', { props: false }],

  // Prevents unnecessary path segments in import and require statements.
  // https://github.com/un-ts/eslint-plugin-import-x/blob/master/docs/rules/no-useless-path-segments.md
  'import/no-useless-path-segments': ['warn', { noUselessIndex: true }],

  // Require quotes around object literal property names
  // https://eslint.style/rules/quote-props
  '@stylistic/quote-props': ['warn', 'as-needed'],

  // Require Object Literal Shorthand Syntax
  // https://eslint.org/docs/rules/object-shorthand
  'object-shorthand': 'warn',

  // Suggest using const
  // https://eslint.org/docs/rules/prefer-const
  'prefer-const': 'warn',

  // Enforce consistent spacing inside braces
  // https://eslint.style/rules/object-curly-spacing
  '@stylistic/object-curly-spacing': ['warn', 'always'],

  // Disallow or enforce spaces inside of brackets
  // https://eslint.style/rules/array-bracket-spacing
  '@stylistic/array-bracket-spacing': ['warn', 'never'],

  // Disallow or enforce spaces inside computed properties
  // https://eslint.style/rules/computed-property-spacing
  '@stylistic/computed-property-spacing': ['warn', 'never'],

  // Require or disallow padding lines between statements
  // https://eslint.style/rules/padding-line-between-statements
  '@stylistic/padding-line-between-statements': [
    'warn',
    {
      blankLine: 'always',
      prev: '*',
      next: 'return',
    },

    {
      blankLine: 'always',
      prev: ['const', 'let', 'var'],
      next: '*',
    },
    {
      blankLine: 'always',
      prev: '*',
      next: ['const', 'let', 'var'],
    },
    {
      blankLine: 'any',
      prev: ['const', 'let', 'var'],
      next: ['const', 'let', 'var'],
    },

    {
      blankLine: 'always',
      prev: 'directive',
      next: '*',
    },
    {
      blankLine: 'any',
      prev: 'directive',
      next: 'directive',
    },

    {
      blankLine: 'always',
      prev: ['case', 'default'],
      next: '*',
    },
    {
      blankLine: 'never',
      prev: 'case',
      next: ['case', 'return'],
    },

    {
      blankLine: 'always',
      prev: 'import',
      next: '*',
    },
    {
      blankLine: 'always',
      prev: '*',
      next: 'export',
    },
    {
      blankLine: 'any',
      prev: ['import', 'export'],
      next: ['import', 'export'],
    },

    {
      blankLine: 'always',
      prev: '*',
      next: 'function',
    },
  ],

  // https://github.com/lydell/eslint-plugin-simple-import-sort
  'simple-import-sort/imports': [
    'warn',
    {
      groups: [
        // Packages. (Things that start with a letter (or digit or underscore), or `@` followed by a letter.)
        ['^@?\\w'],
        // Aliased local imports (e.g., #app, #whatever).
        ['^#'],
        // Parent imports. Put `..` last.
        ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
        // Other relative imports. Put same-folder imports and `.` last.
        ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
        // Style imports.
        ['^.+\\.s?css$'],
        // Side effect imports. eg: import './style.css'
        ['^\\u0000'],
      ],
    },
  ],

  // Disabled due to conflict with `simple-import-sort/imports` rule
  'import/order': 'off',
  'sort-imports': 'off',
}
