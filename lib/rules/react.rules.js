/**
 * React rules, powered by @eslint-react/eslint-plugin (registered under the
 * `react` key in lib/react.js) plus stylistic JSX rules from @stylistic.
 */
/** @type {import('eslint').Linter.RulesRecord} */
export default {
  // --- Correctness (@eslint-react, key: react) ---
  'react/no-access-state-in-setstate': 'error',
  'react/no-array-index-key': 'warn',
  'react/jsx-no-children-prop': 'error',
  'react/dom-no-dangerously-set-innerhtml': 'warn',
  'react/dom-no-dangerously-set-innerhtml-with-children': 'error',
  'react/no-set-state-in-component-did-update': 'error',
  'react/no-set-state-in-component-will-update': 'error',
  'react/no-direct-mutation-state': 'error',
  'react/dom-no-find-dom-node': 'error',
  'react/dom-no-render-return-value': 'error',
  'react/dom-no-unknown-property': 'error',
  'react/no-unsafe-component-will-mount': 'warn',
  'react/no-unsafe-component-will-receive-props': 'warn',
  'react/no-unsafe-component-will-update': 'warn',
  'react/no-unused-state': 'warn',
  'react/dom-no-missing-button-type': 'error',
  'react/dom-no-void-elements-with-children': 'error',
  'react/jsx-no-comment-textnodes': 'error',
  'react/dom-no-unsafe-target-blank': 'error',

  // --- Rescued: style-prop-object -> dom-no-string-style-prop ---
  'react/dom-no-string-style-prop': 'error',

  // --- Rescued: no-deprecated -> per-lifecycle family (@eslint-react splits it up) ---
  'react/no-component-will-mount': 'warn',
  'react/no-component-will-receive-props': 'warn',
  'react/no-component-will-update': 'warn',
  'react/no-context-provider': 'warn',
  'react/dom-no-hydrate': 'warn',
  'react/dom-no-render': 'warn',
  'react/no-use-context': 'warn',
  'react/dom-no-use-form-state': 'warn',

  // --- Adopted: replaces prefer-stateless-function + prefer-es6-class ---
  'react/no-class-component': 'warn',

  // --- Hooks ---
  // @eslint-react ships its own copies of these hook rules (react/*), which would
  // double-report alongside eslint-plugin-react-hooks (react-hooks/*). We defer to
  // react-hooks, the official React-team plugin, and the only one that supports
  // `additionalHooks`, so disable the @eslint-react duplicates.
  'react/exhaustive-deps': 'off',
  'react/rules-of-hooks': 'off',
  'react/set-state-in-effect': 'off',
  'react-hooks/exhaustive-deps': [
    'warn',
    {
      // Effect/memo hooks from @react-hookz/web that take a deps array
      additionalHooks: '(useUpdateEffect|useDeepCompareMemo|useDeepCompareEffect)',
    },
  ],

  // --- Stylistic (@stylistic/jsx-*) ---
  '@stylistic/jsx-closing-bracket-location': 'warn',
  '@stylistic/jsx-closing-tag-location': 'warn',
  '@stylistic/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],
  '@stylistic/jsx-curly-spacing': ['warn', { when: 'never' }],
  '@stylistic/jsx-equals-spacing': ['warn', 'never'],
  '@stylistic/jsx-first-prop-new-line': ['warn', 'multiline-multiprop'],
  '@stylistic/jsx-indent-props': ['warn', 2],
  '@stylistic/jsx-max-props-per-line': ['warn', { maximum: 1, when: 'multiline' }],
  '@stylistic/jsx-pascal-case': 'warn',
  '@stylistic/jsx-tag-spacing': 'warn',
  '@stylistic/jsx-wrap-multilines': 'warn',
  '@stylistic/jsx-self-closing-comp': 'warn',
  '@stylistic/jsx-shorthand-boolean': 'warn',
  '@stylistic/jsx-shorthand-fragment': 'warn',
}
