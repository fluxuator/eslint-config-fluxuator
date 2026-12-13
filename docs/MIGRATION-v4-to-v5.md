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

## Upgrading to 5.1: React and accessibility plugin swap

Version 5.1 replaces two peer plugins with their successors. It ships as a minor release, but it changes which rules
run, so review the lists below before you upgrade.

| Previous peer plugin     | Successor                     | Range     | Rule prefix     |
| ------------------------ | ----------------------------- | --------- | --------------- |
| `eslint-plugin-react`    | `@eslint-react/eslint-plugin` | `^5.30.0` | `react/` (kept) |
| `eslint-plugin-jsx-a11y` | `eslint-plugin-jsx-a11y-x`    | `^0.2.0`  | `jsx-a11y-x/`   |

- `eslint-plugin-react-hooks` stays at `^7`. Hook rules still come only from that plugin.
- `eslint-config-fluxuator/react/typed` is unchanged, except that one type-aware rule moved into it (see below).
- The `react/` prefix is kept, so existing `react/*` disable comments still work for rules that still exist. Accessibility
  disable comments must change from `jsx-a11y/` to `jsx-a11y-x/`.
- The "unmet peer eslint" warning that `eslint-plugin-react@7.37.5` caused with ESLint 10 is gone, and the
  `getFilename` workaround is no longer needed.

```sh
pnpm remove eslint-plugin-react eslint-plugin-jsx-a11y
pnpm add -D @eslint-react/eslint-plugin@^5.30.0 eslint-plugin-jsx-a11y-x@^0.2.0
```

Remove the old plugins only if nothing else in your project uses them. This package no longer loads them.

> **Compatibility note.** Replacing peer plugins in a minor release changes behavior for anyone who still installs
> `eslint-plugin-react` for this config. The React rules now come from `@eslint-react/eslint-plugin`, so a setup that
> relied on the old `react/*` rule set must move to the new plugin. At the time of writing, the maintainer is the only
> consumer of this package, which is why this shipped as 5.1.0 and not 6.0.0.

### Renamed rules

| Previous rule                                  | New rule                                                                      | Behavior change                                             |
| ---------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------- |
| `react/jsx-key`                                | `react/no-missing-key`                                                        | Enabled by the preset at `error`.                           |
| `react/jsx-no-target-blank`                    | `react/dom-no-unsafe-target-blank`                                            | `enforceDynamicLinks` option removed.                       |
| `react/no-danger`                              | `react/dom-no-dangerously-set-innerhtml`                                      |                                                             |
| `react/no-danger-with-children`                | `react/dom-no-dangerously-set-innerhtml-with-children`                        |                                                             |
| `react/no-find-dom-node`                       | `react/dom-no-find-dom-node`                                                  |                                                             |
| `react/no-render-return-value`                 | `react/dom-no-render-return-value`                                            |                                                             |
| `react/style-prop-object`                      | `react/dom-no-string-style-prop`                                              |                                                             |
| `react/void-dom-elements-no-children`          | `react/dom-no-void-elements-with-children`                                    |                                                             |
| `react/button-has-type`                        | `react/dom-no-missing-button-type`                                            | `button`, `submit`, and `reset` options removed.            |
| `react/no-unknown-property`                    | `react/dom-no-unknown-property`                                               |                                                             |
| `react/no-children-prop`                       | `react/jsx-no-children-prop`                                                  |                                                             |
| `react/no-did-update-set-state`                | `react/no-set-state-in-component-did-update`                                  |                                                             |
| `react/no-will-update-set-state`               | `react/no-set-state-in-component-will-update`                                 |                                                             |
| `react/no-unused-prop-types`                   | `react/no-unused-props`                                                       | Type-aware. Moved to `eslint-config-fluxuator/react/typed`. |
| `react/no-deprecated`                          | `react/no-component-will-mount`, `-will-receive-props`, `-will-update`        | Split per lifecycle method.                                 |
| `react/no-unsafe`                              | `react/no-unsafe-component-will-mount`, `-will-receive-props`, `-will-update` | Split per lifecycle method.                                 |
| `jsx-a11y/*` (every rule this package enables) | `jsx-a11y-x/*` with the same names                                            |                                                             |

### Removed rules

These rules have no counterpart in `@eslint-react/eslint-plugin` or `eslint-plugin-jsx-a11y-x`. They are no longer
enabled by this package. Formatting rules are covered by Prettier. Undefined JSX identifiers are covered by TypeScript.

- PropTypes rules: `react/prop-types`, `react/forbid-prop-types`, `react/forbid-foreign-prop-types`,
  `react/default-props-match-prop-types`, `react/require-default-props`.
- Formatting rules: `react/jsx-boolean-value`, `react/jsx-closing-bracket-location`, `react/jsx-closing-tag-location`,
  `react/jsx-curly-brace-presence`, `react/jsx-curly-spacing`, `react/jsx-equals-spacing`,
  `react/jsx-first-prop-new-line`, `react/jsx-indent`, `react/jsx-indent-props`, `react/jsx-max-props-per-line`,
  `react/jsx-props-no-multi-spaces`, `react/jsx-sort-default-props`, `react/jsx-tag-spacing`,
  `react/jsx-wrap-multilines`, `react/jsx-filename-extension`, `react/self-closing-comp`, `react/sort-comp`.
- Other: `react/jsx-no-bind`, `react/jsx-no-duplicate-props`, `react/jsx-no-undef`, `react/jsx-pascal-case`,
  `react/jsx-uses-react`, `react/jsx-uses-vars`, `react/display-name`, `react/no-is-mounted`,
  `react/no-redundant-should-component-update`, `react/no-string-refs`, `react/no-this-in-sfc`, `react/no-typos`,
  `react/no-unescaped-entities`, `react/prefer-es6-class`, `react/prefer-stateless-function`,
  `react/react-in-jsx-scope`, `react/require-render-return`.
- Accessibility: `jsx-a11y/label-has-for`, which is deprecated upstream.

`react/no-unescaped-entities` is the one most likely to matter in practice. Unescaped characters in JSX text are no
longer reported.

### Behavior changes

- **Hook rules are unchanged.** `eslint-plugin-react-hooks` still reports `rules-of-hooks`, `exhaustive-deps`, and the
  other hook rules. The preset's copies of those rules are excluded, so each violation is reported once.
- **New rules from the preset.** `@eslint-react/eslint-plugin` recommended rules are enabled without an old
  equivalent. Several are `error` level by default, such as `react/no-missing-key`, `react/no-nested-component-definitions`,
  `react/no-create-ref`, and `react/dom-no-render`. Turn off any you do not want in your own config.
- **Type-aware rule.** `react/no-unused-props` needs type information, so it runs only with
  `eslint-config-fluxuator/react/typed`. Without that add-on it is off.
- **Version detection.** The `react-x` settings use `version: 'detect'`. The old `getFilename` workaround is removed.
- **JSX runtime.** The config no longer loads the `react/jsx-runtime` preset. No rule requires `React` in scope, so you
  do not need `import React from 'react'` for JSX.
- **Accessibility rules.** `eslint-plugin-jsx-a11y-x` is a 0.x package. Its recommended set matches the rules this
  config enabled before. Edge cases may still differ from the original plugin.

### Verify your setup

```sh
pnpm exec eslint .
```

Then search your code for `jsx-a11y/` disable comments and rename them to `jsx-a11y-x/`.
