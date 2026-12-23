# expand-objects

Put each property on its own line when a single-line object is hard to read.

The rule is registered in the base configs but **off by default**, because it is a formatting preference.

## Rule details

The rule reports an object that starts its first property on the same line as the opening brace when at least one of these is true:

| Case                                              | Limit                               |
| ------------------------------------------------- | ----------------------------------- |
| Any object                                        | Three or more properties            |
| An object that is the value of a property         | Two or more properties              |
| An object with another object as a value          | The inner object has any properties |
| An object on the third level of nesting or deeper | Any properties                      |
| A TypeScript type literal                         | Three or more members               |

Spread elements and methods count as properties.

Nesting counts only objects that are direct values of each other. It starts again inside an array or a function call.

Examples of **incorrect** code:

```typescript
const config = { jsx: { runtime: 'automatic', importSource: 'preact' } }

const point = { x: 1, y: 2, z: 3 }

type Point = { x: number; y: number; z: number }
```

Examples of **correct** code:

```typescript
const config = {
  jsx: {
    runtime: 'automatic',
    importSource: 'preact',
  },
}

const point = { x: 1, y: 2 }

const items = [{ value: 'light', label: 'Light' }]

const state = { items: {} }

const options = {
  suggestions: {
    Foo: {
      '==': 'Use Foo.equals()',
    },
  },
}
```

The rule ignores:

- destructuring patterns, such as `const { a, b, c } = props`
- the inline type of a destructured parameter or of a function's only parameter, because Prettier collapses it again
- interfaces

## Automatic fix

The rule is fixable. The fix only adds a line break after the opening brace. Prettier keeps an object expanded when its
first property is on a new line, and then puts every property on its own line. Run ESLint first and Prettier second:

```shell
eslint . --fix && prettier --write .
```

## Usage

Add the rule after a base config. `allSupportedFiles` limits it to the files the plugin is registered for.

_eslint.config.js_

```javascript
import nodeConfig from '@fluxuator/eslint-config/node'
import { allSupportedFiles } from '@fluxuator/eslint-config/config'

export default [
  ...nodeConfig,
  {
    files: allSupportedFiles,
    rules: {
      'fluxuator/expand-objects': 'warn',
    },
  },
]
```

The rule has no options.

## When not to use it

Leave it off if you do not use Prettier. The fix alone does not separate the remaining properties.

---

[Back to custom rules](../../../docs/CONFIGURATION.md#custom-rules)
