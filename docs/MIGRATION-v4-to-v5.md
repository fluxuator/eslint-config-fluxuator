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
