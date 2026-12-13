# Migrating from 4.x to 5.x

Upgrade the package and run ESLint against your project. Version 5 still requires Node.js 24 or later and supports
ESLint 9 and 10. The package remains ESM.

```sh
pnpm add -D eslint-config-fluxuator@^5
pnpm exec eslint .
```

## Use the public entry points

The public import paths are the same in 4.x and 5.x. If your config points directly into `node_modules`, switch to
the public imports below so it works across changes to the package layout.

| To load                                      | Import from                                                  |
| -------------------------------------------- | ------------------------------------------------------------ |
| React base config                            | `eslint-config-fluxuator` or `eslint-config-fluxuator/react` |
| Node base config                             | `eslint-config-fluxuator/node`                               |
| Shared globs, ignores, and Prettier settings | `eslint-config-fluxuator/config`                             |
| Jest config factory                          | `eslint-config-fluxuator/jest`                               |

Keep spreading the config arrays into your flat config. The Jest export still takes your installed Jest version, such
as `jestConfig(30)`. Existing default imports from `/config` continue to work. Starting in 5.0.1, you can also
[import shared settings by name](CONFIGURATION.md#shared-config-primitives).

## Keep explicit type imports if your project needs them

Version 4 warned when a type needed an explicit type import. Version 5 prefers regular imports at the ESLint level.
If you use `verbatimModuleSyntax` or prefer to keep the 4.x behavior, add this override after the package configs:

```js
import nodeConfig from 'eslint-config-fluxuator/node'
import sharedConfig from 'eslint-config-fluxuator/config'

export default [
  ...nodeConfig,
  {
    files: sharedConfig.onlyTypeScriptFiles,
    rules: {
      '@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
    },
  },
]
```

## Opt back into linting `terraform/`

The base configs and the shared `ignores` list now include `terraform/`. If you lint code in that directory, append
`{ name: 'project/terraform', ignores: ['!terraform/'] }` after the package configs in your flat config.

## Review custom style overrides

The standard Node and React bundles still use Prettier with `semi: false`. If you explicitly re-enable the Stylistic
rules after Prettier, review your overrides for `@stylistic/semi`, `@stylistic/member-delimiter-style`,
`@stylistic/function-paren-newline`, and `@stylistic/object-curly-newline`. To retain the old settings when those rules
are active, use `never` for `@stylistic/semi`, `none` as the multiline member delimiter, and turn off the two new
newline rules.

## Upgrading to 5.1: plugin and rule sync with the reference config

Version 5.1 syncs the React, accessibility, Node, and TypeScript rules with the reference config that FareAmt
uses. Review the lists below before you upgrade. Three changes can break a project that consumes this package, so
read the first section before you update.

### Breaking changes

- **ESLint 9 is no longer a supported peer.** The peer range is now `eslint@^10`. Projects on ESLint 9 must upgrade
  ESLint first or stay on 5.0.
- **The `./config` entry has no default export.** Use named imports instead. `testFiles` is no longer exported.

  ```js
  // 5.0
  import sharedConfig from 'eslint-config-fluxuator/config'
  // 5.1
  import { ignores, onlyTypeScriptFiles, prettierConfig } from 'eslint-config-fluxuator/config'
  ```

- **Replacing peer plugins in a minor release changes behavior.** `eslint-plugin-react` is no longer loaded by this
  package. Its React rules now come from `@eslint-react/eslint-plugin`. Any setup that relied on the old `react/*` rule
  set must move to the new plugin. The maintainer is the only consumer of this package, which is why this ships as 5.1
  and not 6.0.

### Plugins

| Peer plugin                 | Range                                          | Registration                                         |
| --------------------------- | ---------------------------------------------- | ---------------------------------------------------- |
| `eslint-plugin-react`       | replaced by `@eslint-react/eslint-plugin` `^5` | `react`                                              |
| `eslint-plugin-jsx-a11y`    | replaced by `eslint-plugin-jsx-a11y-x` `^0.2`  | `jsx-a11y`                                           |
| `eslint-plugin-react-hooks` | `^6 \|\| ^7`                                   | `react-hooks`, unchanged                             |
| `eslint-plugin-import-x`    | bundled                                        | `import`, rule IDs now `import/*` (was `import-x/*`) |

```sh
pnpm remove eslint-plugin-react eslint-plugin-jsx-a11y
pnpm add -D @eslint-react/eslint-plugin@^5 eslint-plugin-jsx-a11y-x@^0.2
```

Disable comments do not change for accessibility: `jsx-a11y/*` still works. Replace `import-x/*` disable comments with
`import/*`. Remove the old plugins only if nothing else in your project uses them.

### Renamed rules

React rules now use the `@eslint-react` names. Rules that were renamed to `@stylistic` are listed separately.

| Previous rule                         | New rule                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------- |
| `react/button-has-type`               | `react/dom-no-missing-button-type`                                            |
| `react/jsx-no-target-blank`           | `react/dom-no-unsafe-target-blank`                                            |
| `react/no-children-prop`              | `react/jsx-no-children-prop`                                                  |
| `react/no-danger`                     | `react/dom-no-dangerously-set-innerhtml`                                      |
| `react/no-danger-with-children`       | `react/dom-no-dangerously-set-innerhtml-with-children`                        |
| `react/no-deprecated`                 | `react/no-component-will-mount`, `-will-receive-props`, `-will-update`        |
| `react/no-did-update-set-state`       | `react/no-set-state-in-component-did-update`                                  |
| `react/no-will-update-set-state`      | `react/no-set-state-in-component-will-update`                                 |
| `react/no-find-dom-node`              | `react/dom-no-find-dom-node`                                                  |
| `react/no-render-return-value`        | `react/dom-no-render-return-value`                                            |
| `react/no-unknown-property`           | `react/dom-no-unknown-property`                                               |
| `react/no-unsafe`                     | `react/no-unsafe-component-will-mount`, `-will-receive-props`, `-will-update` |
| `react/prefer-es6-class`              | `react/no-class-component`                                                    |
| `react/style-prop-object`             | `react/dom-no-string-style-prop`                                              |
| `react/void-dom-elements-no-children` | `react/dom-no-void-elements-with-children`                                    |
| `react/jsx-curly-brace-presence`      | `@stylistic/jsx-curly-brace-presence`                                         |
| `react/jsx-pascal-case`               | `@stylistic/jsx-pascal-case`                                                  |
| `react/self-closing-comp`             | `@stylistic/jsx-self-closing-comp`                                            |
| `no-native-reassign` (ESLint core)    | `no-object-constructor` (ESLint core, reference name)                         |
| `no-new-object` (ESLint core)         | `no-object-constructor` (ESLint core, reference name)                         |

### Removed rules

These rules have no successor in the reference config, so this package no longer enables them.

- PropTypes rules: `react/forbid-foreign-prop-types`, `react/require-default-props`, `react/prop-types`, `react/forbid-prop-types`,
  `react/default-props-match-prop-types`, `react/no-unused-prop-types`.
- Other React rules: `react/jsx-boolean-value`, `react/jsx-no-bind`, `react/jsx-no-duplicate-props`,
  `react/jsx-no-undef`, `react/jsx-uses-vars`, `react/no-is-mounted`, `react/no-redundant-should-component-update`,
  `react/no-string-refs`, `react/no-this-in-sfc`, `react/no-typos`, `react/no-unescaped-entities`,
  `react/require-render-return`, `react/sort-comp`.
- `class-methods-use-this` was enabled only for React files, with a list of lifecycle exceptions. It is removed.

`react/no-unescaped-entities` is the one most likely to matter in practice. Unescaped characters in JSX text are no
longer reported.

### Added rules

The reference config enables these rules, and this package does too. Several are `error` level, as in the reference.

- React: `react/no-missing-key`, `react/no-nested-component-definitions`, `react/no-create-ref`,
  `react/jsx-no-key-after-spread`, `react/dom-no-render`, `react/use-state`, and the other rules listed in
  `lib/rules/react.rules.js` and in the `@eslint-react` recommended preset.
- Stylistic JSX: `@stylistic/jsx-shorthand-boolean`, `@stylistic/jsx-shorthand-fragment`, and the other
  `@stylistic/jsx-*` rules in `lib/rules/react.rules.js`.
- Node: `no-else-return` (with `allowElseIf`), `no-lonely-if`, `no-promise-executor-return`,
  `no-unused-private-class-members`, `@stylistic/object-curly-spacing`, `@stylistic/array-bracket-spacing`.
- `import/order` is set to `off`, as in the reference.

### Severity changes

- `react/jsx-no-comment-textnodes`, `react/no-direct-mutation-state`, and `react/no-access-state-in-setstate` are now
  `error`, as in the reference.
- `react-hooks/exhaustive-deps` now uses `additionalHooks` for `useUpdateEffect`, `useDeepCompareMemo`, and
  `useDeepCompareEffect`.

### Hooks

`eslint-plugin-react-hooks` still reports the hook rules. The `@eslint-react` copies `react/rules-of-hooks`,
`react/exhaustive-deps`, and `react/set-state-in-effect` are turned off, so each violation is reported once.

### Type-aware add-on

`eslint-config-fluxuator/react/typed` and `eslint-config-fluxuator/node/typed` now use the reference type-aware set:
`@typescript-eslint/no-floating-promises`, `switch-exhaustiveness-check`, `no-unnecessary-condition`,
`prefer-nullish-coalescing`, `prefer-optional-chain`, and `no-deprecated`, all `warn`. The typed add-on no longer
spreads ESLint core recommended rules. The React add-on no longer adds `react/no-unused-props`.

### Accessibility

The enabled `jsx-a11y` rules did not change. The same 31 rules are active, and the plugin is now
`eslint-plugin-jsx-a11y-x`. That package is a 0.x release, so edge cases can differ from `eslint-plugin-jsx-a11y`.

### Other changes

- The React Testing Library add-on no longer spreads the plugin's `flat/react` preset. Its rules come only from
  `lib/rules/testing-library.rules.js`.
- The Prettier config no longer turns on `@stylistic/list-style` (the reference does not).
- The `react-x` settings use `version: 'detect'`, and the `getFilename` workaround is removed.
- Coverage thresholds are unchanged.
