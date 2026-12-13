# Migrating from 4.x to 5.x

Upgrade the package and run ESLint against your project. Version 5 still requires Node.js 24 or later and supports
ESLint 9 and 10. The package remains ESM.

```sh
pnpm add -D eslint-config-fluxuator@^5
pnpm exec eslint .
```

## Use the public entry points

The public import paths are the same in 4.x and 5.x. Some files moved inside the package, so replace any references to
its physical layout, such as `node_modules/eslint-config-fluxuator/lib/index.js`, with the public imports below.

| To load                                      | Import from                                                  |
| -------------------------------------------- | ------------------------------------------------------------ |
| React base config                            | `eslint-config-fluxuator` or `eslint-config-fluxuator/react` |
| Node base config                             | `eslint-config-fluxuator/node`                               |
| Shared globs, ignores, and Prettier settings | `eslint-config-fluxuator/config`                             |
| Jest config factory                          | `eslint-config-fluxuator/jest`                               |

Keep spreading the config arrays into your flat config. The Jest export still takes your installed Jest version, such
as `jestConfig(30)`, and the `/config` export is still an object.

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
