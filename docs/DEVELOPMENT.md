# Development

```sh
pnpm install --frozen-lockfile
pnpm audit
pnpm lint
pnpm format:check
pnpm check-types
pnpm build:types
pnpm test:cov
pnpm exec sh scripts/check-pre-commit.sh
```

Use `pnpm test` to run Vitest without coverage, or `pnpm test:unit` and `pnpm test:eslint` to run one test project.
The IDE run configurations in `.run/` use the same test projects.

## ESLint Config Inspector

[Open the online Config Inspector](https://www.shkodiak.com/eslint-config-fluxuator/) to browse the latest published release.

Inspect the combined React, Node, Jest, Vitest, accessibility, Testing Library and Prettier configs locally:

```sh
pnpm lint:config-inspector
```

Build a static inspector into `public/` with `pnpm lint:config-inspector:build`.
The inspector uses Jest 30 rule settings as an example; consumers should pass their installed Jest version to
`jestConfig(version)`.

## Agent guidance and skills

Repository guidance lives in [AGENTS.md](../AGENTS.md).
Skills are provided by the agent's installed plugins; this repository does not bundle skills or depend on a
private team marketplace.

To register the optional Ponytail marketplace with Codex:

```sh
codex plugin marketplace add DietrichGebert/ponytail
```

Registering a marketplace does not install its plugins or skills.
