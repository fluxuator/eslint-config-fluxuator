/**
 * https://eslint.style/packages/default
 * https://eslint.style/guide/migration
 */
/** @type {import('eslint').Linter.RulesRecord} */
export default {
  /************************ Common rules ************************/
  '@stylistic/semi': ['warn', 'always'],

  // Enforce consistent indentation (indent)
  '@stylistic/indent': [
    'warn',
    2,
    {
      SwitchCase: 1,
      offsetTernaryExpressions: true,
    },
  ],

  // Require a specific member delimiter style for interfaces and type literals
  '@stylistic/member-delimiter-style': [
    'warn',
    {
      multiline: {
        delimiter: 'semi',
        requireLast: true,
      },
    },
  ],
}
