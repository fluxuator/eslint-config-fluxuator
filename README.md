# eslint-config-fluxuator

Shareable [ESLint](https://eslint.org) flat configs for Node.js and React projects using JavaScript or TypeScript.

[![Build status](https://github.com/fluxuator/eslint-config-fluxuator/actions/workflows/prod-ci-cd.yml/badge.svg?branch=main)](https://github.com/fluxuator/eslint-config-fluxuator/actions/workflows/prod-ci-cd.yml)
[![Latest release](https://img.shields.io/github/v/release/fluxuator/eslint-config-fluxuator)](https://github.com/fluxuator/eslint-config-fluxuator/releases/latest)
[![ESLint](https://img.shields.io/badge/ESLint-9%20%7C%2010-4B32C3?logo=eslint&logoColor=white)](https://eslint.org)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A5%2024-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![ESM only](https://img.shields.io/badge/module-ESM%20only-F7DF1E?logo=javascript&logoColor=black)](https://nodejs.org/api/esm.html)
[![TypeScript](https://img.shields.io/badge/TypeScript-5%20%7C%206-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?logo=prettier&logoColor=black)](https://prettier.io)

Upgrading from 4.x? See the [migration guide for 5.x](https://github.com/fluxuator/eslint-config-fluxuator/blob/main/docs/MIGRATION-v4-to-v5.md).
Explore the latest release in the [online Config Inspector](https://www.shkodiak.com/eslint-config-fluxuator/).

## Installation

Requires Node.js >=24. Install this package from the public npm registry.

This package is pure ESM. Your own `eslint.config.js` needs to be loadable as an ES module —
either add `"type": "module"` to your project's `package.json`, or name the file `eslint.config.mjs`.

### React App

1. Install this package and ESLint

```sh
pnpm add -D eslint-config-fluxuator \
            "eslint@^9.0.0 || ^10.0.0" \
            eslint-plugin-react@^7.37.0 eslint-plugin-react-hooks@^7.0.0 \
            typescript@^6 \
            typescript-eslint@^8 \
            prettier@^3 eslint-config-prettier@^10 eslint-plugin-prettier@^5
```

2. Create a file named `eslint.config.js` in the root folder of your project. `.` bundles the Node, React and
   Prettier rules together — it's an alias for `./react`.

```js
import fluxuatorConfig from 'eslint-config-fluxuator'

export default [...fluxuatorConfig]
```

3. You can override the settings from `eslint-config-fluxuator` by appending your own flat config object to the array. Learn more about [configuring ESLint](https://eslint.org/docs/latest/use/configure/configuration-files) on the ESLint website.

```js
import fluxuatorConfig from 'eslint-config-fluxuator'

export default [
  ...fluxuatorConfig,
  {
    rules: {
      'some-annoying-rule': 'off',
    },
  },
]
```

4. Add a script to your package.json to check your project with ESLint.

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "pnpm lint --fix --max-warnings 0"
  }
}
```

### NodeJS App

1. Install this package, ESLint and the necessary plugins

```sh
pnpm add -D eslint-config-fluxuator \
            "eslint@^9.0.0 || ^10.0.0" \
            typescript@^6 \
            typescript-eslint@^8 \
            prettier@^3 eslint-config-prettier@^10 eslint-plugin-prettier@^5
```

2. Create a file named `eslint.config.js` in the root folder of your project:

```js
import nodeConfig from 'eslint-config-fluxuator/node'

export default [...nodeConfig]
```

3. You can override the settings from `eslint-config-fluxuator` by appending your own flat config object to the array. Learn more about [configuring ESLint](https://eslint.org/docs/latest/use/configure/configuration-files) on the ESLint website.

```js
import nodeConfig from 'eslint-config-fluxuator/node'

export default [
  ...nodeConfig,
  {
    rules: {
      'some-annoying-rule': 'off',
    },
  },
]
```

That's it!

## Extensions

### Type-aware TypeScript linting

The base React and Node configs parse TypeScript but do not require a `tsconfig.json`. To enable rules that need
TypeScript type information, spread the matching typed add-on after the base config. The typed add-ons use
TypeScript's project service, so do not also configure `parserOptions.project`.

```js
import fluxuatorConfig from 'eslint-config-fluxuator'
import typedReactConfig from 'eslint-config-fluxuator/react/typed'

export default [...fluxuatorConfig, ...typedReactConfig]
```

For a Node project, import `eslint-config-fluxuator/node/typed` instead. If your project already configures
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
import fluxuatorConfig from 'eslint-config-fluxuator'
import jestConfig from 'eslint-config-fluxuator/jest'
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
import fluxuatorConfig from 'eslint-config-fluxuator'
import vitestConfig from 'eslint-config-fluxuator/vitest'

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
import fluxuatorConfig from 'eslint-config-fluxuator'
import vitestConfig from 'eslint-config-fluxuator/vitest'
import reactTestingLibraryConfig from 'eslint-config-fluxuator/react-testing-library'

export default [...fluxuatorConfig, ...vitestConfig, ...reactTestingLibraryConfig]
```

### Prettier

This config also ships with optional Prettier rules for ESLint.

1. Install the Prettier tool (if you don't already have them installed).

```sh
pnpm add -D prettier eslint-config-prettier eslint-plugin-prettier
```

2. Enable these rules by spreading the Prettier config into your ESLint config array. Make sure to put it
   last, so it gets the chance to override other configs.

```js
import fluxuatorConfig from 'eslint-config-fluxuator'
import prettierConfig from 'eslint-config-fluxuator/prettier'

export default [...fluxuatorConfig, ...prettierConfig]
```

### Accessibility Checks

Accessibility rules are an optional add-on. Install the plugin and spread the a11y config into your ESLint config array:

```sh
pnpm add -D eslint-plugin-jsx-a11y
```

```js
import fluxuatorConfig from 'eslint-config-fluxuator'
import a11yConfig from 'eslint-config-fluxuator/a11y'

export default [...fluxuatorConfig, ...a11yConfig]
```

## Custom rules

This config also ships a small set of custom rules, in addition to the ones provided by third-party plugins.

- [`fluxuator/no-class-comparison`](lib/plugins/rules/no-class-comparison.md) — enabled by default in `.`, `./node` and `./react`. Disallows comparing class instances with comparison operators and suggests alternative ways to compare them (e.g. an `.equals()` method).
- [`fluxuator/restrict-import-paths`](lib/plugins/rules/restrict-import-paths.md) — registered but **not** enabled by default, and not currently exposed via a standalone export. Restricts import paths to a certain depth and suggests the aliased path instead (or vice versa), resolving path aliases from your project's `tsconfig.json`.

## Shared config primitives

If you're writing your own flat config object and want it to respect the same ignore patterns and file globs
this config uses internally, import them from `eslint-config-fluxuator/config` instead of hardcoding your own.
`eslint-config-fluxuator/config` is a single default export (an object of primitives), not named exports —
destructure it after importing:

```js
import fluxuatorConfig from 'eslint-config-fluxuator'
import configPrimitives from 'eslint-config-fluxuator/config'

const { ignores, onlyTypeScriptFiles } = configPrimitives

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

- `ignores` — the default ignore patterns (`dist/`, `build/`, `terraform/`, `node_modules/`, etc.)
- `allSupportedFiles` — glob matching every supported JS/TS extension
- `onlyTypeScriptFiles` — glob matching only TypeScript extensions
- `testFiles` — glob matching test files (`__tests__/**` and `*.spec.*`/`*.test.*`)
- `prettierConfig` — the shared Prettier options object this config passes to `prettier/prettier`

## Development

```sh
pnpm install --frozen-lockfile
pnpm audit
pnpm lint
pnpm format:check
pnpm check-types
pnpm build:types
pnpm test:cov
```

Use `pnpm test` to run Vitest without coverage, or `pnpm test:unit` and `pnpm test:eslint` to run one test project.
The IDE run configurations in `.run/` use the same test projects.

## Troubleshooting

### ESLint Config Inspector

Inspect the combined React, Node, Jest, Vitest, accessibility, Testing Library and Prettier configs locally:

```sh
pnpm lint:config-inspector
```

Build a static inspector into `public/` with `pnpm lint:config-inspector:build`.
The inspector uses Jest 30 rule settings as an example; consumers should pass their installed Jest version to
`jestConfig(version)`.

### Agent guidance and skills

Repository guidance lives in [AGENTS.md](AGENTS.md).
Skills are provided by the agent's installed plugins; this repository does not bundle skills or depend on a
private team marketplace.

To register the optional Ponytail marketplace with Codex:

```sh
codex plugin marketplace add DietrichGebert/ponytail
```

Registering a marketplace does not install its plugins or skills.
