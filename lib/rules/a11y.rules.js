/**
 * We use eslint-loader so even warnings are very visible.
 * This is why we prefer to use "WARNING" level for potential warns,
 * and we try not to use "warn" level at all.
 */
export default {
  // https://github.com/jsx-eslint/eslint-plugin-jsx-a11y-x
  'jsx-a11y-x/alt-text': 'warn',
  'jsx-a11y-x/anchor-has-content': 'warn',
  'jsx-a11y-x/anchor-is-valid': [
    'warn',
    {
      aspects: ['noHref', 'invalidHref'],
    },
  ],
  'jsx-a11y-x/aria-activedescendant-has-tabindex': 'warn',
  'jsx-a11y-x/aria-props': 'warn',
  'jsx-a11y-x/aria-proptypes': 'warn',
  'jsx-a11y-x/aria-role': ['warn', { ignoreNonDOM: true }],
  'jsx-a11y-x/aria-unsupported-elements': 'warn',
  'jsx-a11y-x/heading-has-content': 'warn',
  'jsx-a11y-x/iframe-has-title': 'warn',
  'jsx-a11y-x/img-redundant-alt': 'warn',
  'jsx-a11y-x/no-access-key': 'warn',
  'jsx-a11y-x/no-distracting-elements': 'warn',
  'jsx-a11y-x/no-redundant-roles': 'warn',
  'jsx-a11y-x/role-has-required-aria-props': 'warn',
  'jsx-a11y-x/role-supports-aria-props': 'warn',
  'jsx-a11y-x/scope': 'warn',
}
