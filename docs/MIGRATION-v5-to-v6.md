# Migration from 5.x to 6.x

The package `eslint-config-fluxuator` is now `@fluxuator/eslint-config`. The rules and the entry points are the same.

1. Replace the package:

   ```bash
   pnpm remove eslint-config-fluxuator
   pnpm add -D @fluxuator/eslint-config
   ```

2. In your ESLint and Prettier configs, replace `eslint-config-fluxuator` with `@fluxuator/eslint-config` in each import.
3. If `pnpm-workspace.yaml` names the package, for example in `minimumReleaseAgeExclude`, use the new name there.
