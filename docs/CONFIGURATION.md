# Configuration

## Extensions

### Type-aware TypeScript linting

The base React and Node configs parse TypeScript but do not require a `tsconfig.json`. To enable rules that need
TypeScript type information, spread the matching typed add-on after the base config. The typed add-ons use
TypeScript's project service, so do not also configure `parserOptions.project`.

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import typedReactConfig from '@fluxuator/eslint-config/react/typed'

export default [...fluxuatorConfig, ...typedReactConfig]
```

For a Node project, import `@fluxuator/eslint-config/node/typed` instead. If your project already configures
`parserOptions.project`, keep the base config and layer your own typed ESLint configuration on top; scope it to
TypeScript files so it does not try to parse `eslint.config.js` as part of the TypeScript project.

### Jest

This config also ships with optional Jest rules for ESLint (based
on [`eslint-plugin-jest`](https://github.com/jest-community/eslint-plugin-jest))

1. Install the ESLint plugin for Jest (if you don't already have it installed).

```sh
pnpm add -D jest eslint-plugin-jest
```

2. Enable these rules by spreading the Jest config into your ESLint config array. `./jest` is a function that takes
   your installed Jest version, used by `eslint-plugin-jest`'s version-aware rules.

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import jestConfig from '@fluxuator/eslint-config/jest'
import jestPackageJson from 'jest/package.json' with { type: 'json' }

export default [...fluxuatorConfig, ...jestConfig(jestPackageJson.version)]
```

### Vitest

If you use Vitest for your tests, you can enable additional rules for it.
This config also ships with optional Vitest rules for ESLint (based
on [`@vitest/eslint-plugin`](https://github.com/vitest-dev/eslint-plugin-vitest))

1. Install the ESLint plugin for Vitest

```sh
pnpm add -D vitest @vitest/eslint-plugin
```

2. Enable these rules by spreading the Vitest config into your ESLint config array.

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import vitestConfig from '@fluxuator/eslint-config/vitest'

export default [...fluxuatorConfig, ...vitestConfig]
```

### React Testing Library

You can also charge your ESLint with additional power
of [`eslint-plugin-testing-library`](https://github.com/testing-library/eslint-plugin-testing-library) rules.

```sh
pnpm add -D eslint-plugin-testing-library
```

and enable additional rules

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import vitestConfig from '@fluxuator/eslint-config/vitest'
import reactTestingLibraryConfig from '@fluxuator/eslint-config/react-testing-library'

export default [...fluxuatorConfig, ...vitestConfig, ...reactTestingLibraryConfig]
```

### Prettier

The Node.js and React presets already include Prettier. Use the standalone Prettier preset if you want to add the
same formatting rules to another ESLint config.

1. Install the Prettier tool (if you don't already have them installed).

```sh
pnpm add -D prettier eslint-config-prettier eslint-plugin-prettier
```

2. Enable these rules by spreading the Prettier config into your ESLint config array. Make sure to put it
   last, so it gets the chance to override other configs.

```js
import prettierConfig from '@fluxuator/eslint-config/prettier'

export default [...prettierConfig]
```

### Accessibility Checks

Accessibility rules are an optional add-on. Install the plugin and spread the a11y config into your ESLint config array:

```sh
pnpm add -D eslint-plugin-jsx-a11y-x
```

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import a11yConfig from '@fluxuator/eslint-config/a11y'

export default [...fluxuatorConfig, ...a11yConfig]
```

## Custom rules

This config also ships a small set of custom rules, in addition to the ones provided by third-party plugins.

- [`fluxuator/expand-objects`](../lib/plugins/rules/expand-objects.md) - registered but **not** enabled by default. Puts each property of long and nested objects on its own line. Fixable, works together with Prettier.
- [`fluxuator/no-class-comparison`](../lib/plugins/rules/no-class-comparison.md) - enabled by default in `.`, `./node` and `./react`. Disallows comparing class instances with comparison operators and suggests alternative ways to compare them (e.g. an `.equals()` method).
- [`fluxuator/restrict-import-paths`](../lib/plugins/rules/restrict-import-paths.md) - registered but **not** enabled by default, and not currently exposed via a standalone export. Restricts import paths to a certain depth and suggests the aliased path instead (or vice versa), resolving path aliases from your project's `tsconfig.json`.

## Shared config primitives

If you're writing your own flat config object and want it to respect the same ignore patterns and file globs
this config uses internally, import them from `@fluxuator/eslint-config/config` instead of hardcoding your own.
`@fluxuator/eslint-config/config` exports `ignores`, `allSupportedFiles`, `onlyTypeScriptFiles`, and `prettierConfig`
by name. It has no default export.

```js
import fluxuatorConfig from '@fluxuator/eslint-config'
import { ignores, onlyTypeScriptFiles } from '@fluxuator/eslint-config/config'

export default [
  ...fluxuatorConfig,
  {
    files: onlyTypeScriptFiles,
    ignores,
    rules: {
      // your custom TypeScript-only rules
    },
  },
]
```

The default export has these properties:

- `ignores` - the default ignore patterns (`dist/`, `build/`, `terraform/`, `node_modules/`, etc.)
- `allSupportedFiles` - glob matching every supported JS/TS extension
- `onlyTypeScriptFiles` - glob matching only TypeScript extensions
- `prettierConfig` - the shared Prettier options object this config passes to `prettier/prettier`
