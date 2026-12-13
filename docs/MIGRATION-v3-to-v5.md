# Migrating from 3.x to 5.x

Version 3 already uses ESLint flat config. Version 5 is ESM and requires Node.js 24 or later. If your ESLint config
still uses `require()` and `module.exports`, rename it to `eslint.config.mjs` and switch to ESM imports and exports.
Using `.mjs` lets the rest of your project stay on CommonJS.

Before, in `eslint.config.js` or `eslint.config.cjs`:

```js
module.exports = [...require('eslint-config-fluxuator/node')]
```

After, in `eslint.config.mjs`:

```js
import nodeConfig from 'eslint-config-fluxuator/node'

export default [...nodeConfig]
```

Keep the order of your presets and overrides. If you also use the Jest preset, continue calling its default export
with the installed Jest version. See [configuration examples](CONFIGURATION.md) for Jest and other add-ons.

Then follow the [4.x to 5.x guide](MIGRATION-v4-to-v5.md) to install version 5 and review the new defaults.

## If you still use `.eslintrc`

Use the [official ESLint Configuration Migrator](https://eslint.org/docs/latest/use/configure/migration-guide#migrate-your-config-file)
to convert a legacy config to flat config, then review the result and apply the imports shown above.

```sh
npx @eslint/migrate-config .eslintrc.json
```
