# Repository guidance

## Architecture and conventions

- `eslint-config-fluxuator` is a pure ESM package for ESLint flat configs. Use explicit `.js` extensions in relative imports. Consumers spread the config arrays into `eslint.config.js`.
- Public entry points are defined in `package.json#exports`. The root entry point, `lib/index.js`, re-exports `lib/react.js`. The `./jest` entry point takes the consumer's Jest version and returns a config array. The `./config` entry point exposes `ignores`, `allSupportedFiles`, `onlyTypeScriptFiles`, and `prettierConfig` as named exports from `lib/shared.config.js`.
- Keep third-party rule settings in `lib/rules/*.rules.js` and compose them in `lib/`. Keep Prettier last in the base config arrays and preserve `semi: false`. Scope TypeScript blocks with `onlyTypeScriptFiles`, and Jest, Vitest, and React Testing Library rules with `testFiles`. Layer Jest and Vitest overrides after their plugin presets. Disable a core rule in `typescript.rules.js` when adding its `@typescript-eslint` replacement.
- `lib/base.js` builds the config that Node.js and React share. Put common settings there and pass React additions from `lib/react.js`.
- React uses Espree with JSX. `@eslint-react/eslint-plugin` is registered as `react`, and its preset keys are remapped to `react/*`. Its hook rules are turned off in `react.rules.js`, so `eslint-plugin-react-hooks` owns them. Node excludes React and JSX. Both bases include non-type-aware TypeScript rules. The opt-in `./react/typed` and `./node/typed` entries enable project service and `typeAwareRules` through `lib/typed.js`. Accessibility (`eslint-plugin-jsx-a11y-x`, registered as `jsx-a11y`) and React Testing Library are opt-in add-ons.
- Both bases register `lib/plugins/fluxuator.plugin.js`. Keep the `fluxuator` namespace in filenames, rule IDs, config names, and docs. `no-class-comparison` is enabled by default and requires `lodash.defaultsdeep`. `expand-objects` is registered but off by default. `restrict-import-paths` is off until configured with the consumer's tsconfig options. Keep custom rules in `lib/plugins/rules/`, helpers in `lib/plugins/utils/`, and tsconfig fixtures in `lib/plugins/__fixtures__/`. Vitest runs `*.eslint-spec.ts` via ESLint `RuleTester` with globals enabled, and `*.spec.*` files as unit tests.
- Keep ESLint a required peer and declare consumer-supplied plugins and tools as optional peers. Use hard dependencies for packages required unconditionally by the configs.

## Development and releases

- Use Node.js 24 or later (`.nvmrc` pins 26 locally). Use Corepack with the `packageManager` version in `package.json` and install with `pnpm install`.
- The repo lints itself with its Node and Vitest configs. Run `pnpm lint`, `pnpm format:check`, `pnpm check-types`,
  `pnpm build:types`, and `pnpm test:cov` after changes. Use `pnpm test` for a quick run without coverage, or
  `pnpm test:unit` and `pnpm test:eslint` to target one project. Use `pnpm format:fix` to format. `make lint` and
  `make lint-staged` wrap the corresponding pnpm commands.
- Keep published runtime entry points in JavaScript. `pnpm build:types` generates declarations in `dist/types`, and npm builds them again before packing the package.
- `pnpm lint:config-inspector` opens the inspector. Validate changes to `eslint.config-inspector.ts` with `pnpm lint:config-inspector:build`, which builds into `public/`. The inspector composes the optional configs and uses Jest 30 settings without installing Jest.
- Pre-commit runs `lint-staged` to fix staged JavaScript and TypeScript with ESLint and format other staged files with Prettier. The `commit-msg` hook uses `.commitlintrc.ts` to enforce Conventional Commits. GitHub releases use semantic-release on `main`. Follow `package.json#release.plugins` when choosing commit types and scopes because they affect versioning, including patch releases for `chore(deps)`. A new or newly enabled lint rule is `feat(rule):` and releases a patch.

## Agent workflow

- If `.local/agent-guidance.md` exists, read it for checkout-specific maintenance instructions.
- Default to `ponytail:ponytail` for implementation and refactoring when available. Use Caveman in full mode for agent communication when the skill is available. If a skill is unavailable, continue with concise communication. Skills come from installed agent plugins, with no repository-local skills or private marketplace requirements.
- Run terminal commands through RTK when `rtk` is installed. Limit file reads, searches, command output, and explanations to what the task requires.
- Prefer simple, minimal solutions. Preserve correctness, security, and necessary validation. Keep code, documentation, commit messages, and PR descriptions professional and readable.
