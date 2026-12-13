/**
 * This file contains the React rules, keyed by the `react/` prefix that
 * lib/react.js registers @eslint-react/eslint-plugin under.
 *
 * Every key must exist in @eslint-react/eslint-plugin. Rules that have no
 * counterpart there were removed; see docs/MIGRATION-v4-to-v5.md.
 * Docs: https://eslint-react.xyz/docs/rules
 */
export default {
  // Disallow target="_blank" on links without rel="noreferrer"
  'react/dom-no-unsafe-target-blank': 'warn',

  // Prevent dangerouslySetInnerHTML from being used together with children
  'react/dom-no-dangerously-set-innerhtml-with-children': 'warn',

  // Prevent usage of dangerouslySetInnerHTML
  'react/dom-no-dangerously-set-innerhtml': 'warn',

  // Prevent usage of find-dom-node
  'react/dom-no-find-dom-node': 'warn',

  // Require style prop value be an object instead of a string
  'react/dom-no-string-style-prop': 'warn',

  // Disallow using ReactDOM.render's return value
  'react/dom-no-render-return-value': 'warn',

  // Prevent void DOM elements from receiving children
  'react/dom-no-void-elements-with-children': 'warn',

  // Require button elements to have an explicit type attribute
  'react/dom-no-missing-button-type': 'warn',

  // Prevent usage of unknown DOM property
  'react/dom-no-unknown-property': 'warn',

  // Prevent accidental JS comments from being injected into JSX as text
  'react/jsx-no-comment-textnodes': 'warn',

  // Prevent passing of children as props
  'react/jsx-no-children-prop': 'warn',

  // Prevent direct mutation of this.state
  'react/no-direct-mutation-state': 'warn',

  // Prevent usage of this.state within this.setState
  'react/no-access-state-in-setstate': 'warn',

  // Prevent usage of Array index in keys
  'react/no-array-index-key': 'warn',

  // Prevent unused state values
  'react/no-unused-state': 'warn',

  // Prevent setState in componentDidUpdate
  'react/no-set-state-in-component-did-update': 'warn',

  // Prevent setState in componentWillUpdate
  'react/no-set-state-in-component-will-update': 'warn',

  // Lifecycle methods that replaced react/no-deprecated (per-lifecycle split)
  'react/no-component-will-mount': 'warn',
  'react/no-component-will-receive-props': 'warn',
  'react/no-component-will-update': 'warn',

  // Prevent usage of UNSAFE_ lifecycle methods (replaces react/no-unsafe)
  'react/no-unsafe-component-will-mount': 'warn',
  'react/no-unsafe-component-will-receive-props': 'warn',
  'react/no-unsafe-component-will-update': 'warn',

  // https://github.com/facebook/react/tree/master/packages/eslint-plugin-react-hooks
  // Hook rules stay with eslint-plugin-react-hooks; @eslint-react's duplicates are excluded in lib/react.js
  'react-hooks/rules-of-hooks': 'error',

  'react-hooks/exhaustive-deps': 'warn',

  '@stylistic/jsx-quotes': ['warn', 'prefer-double'],

  'class-methods-use-this': [
    'warn',
    {
      exceptMethods: [
        'render',
        'getInitialState',
        'getDefaultProps',
        'getChildContext',
        'componentWillMount',
        'UNSAFE_componentWillMount',
        'componentDidMount',
        'componentWillReceiveProps',
        'UNSAFE_componentWillReceiveProps',
        'shouldComponentUpdate',
        'componentWillUpdate',
        'UNSAFE_componentWillUpdate',
        'componentDidUpdate',
        'componentWillUnmount',
        'componentDidCatch',
        'getSnapshotBeforeUpdate',
      ],
    },
  ],
}
