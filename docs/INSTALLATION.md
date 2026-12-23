# Installation

Use Node.js 24 or later and ESLint 9 or 10. Install the package and the dependencies shared by the Node.js and React presets:

```sh
pnpm add -D @fluxuator/eslint-config 'eslint@^9.0.0 || ^10.0.0' \
  typescript@^6 typescript-eslint@^8 \
  prettier@^3 eslint-config-prettier@^10 eslint-plugin-prettier@^5
```

Use `eslint.config.mjs`, or use `eslint.config.js` if `package.json` sets `"type": "module"`.

## Node.js

```js
import nodeConfig from '@fluxuator/eslint-config/node'

export default [...nodeConfig]
```

## React

Install the React plugins as well:

```sh
pnpm add -D @eslint-react/eslint-plugin@^5.30.0 eslint-plugin-react-hooks@^7.0.0
```

The root export is the React preset. It includes the shared Node.js rules, React rules, and Prettier.

```js
import reactConfig from '@fluxuator/eslint-config'

export default [...reactConfig]
```

## Run ESLint

Add the commands you use to `package.json` under `scripts`:

```json
{
  "scripts": {
    "lint": "eslint .",
    "lint:fix": "eslint . --fix --max-warnings 0"
  }
}
```

Append your own config objects after the presets to override rules. See the [configuration guide](CONFIGURATION.md)
for optional presets, type-aware linting, and shared settings.
