# expand-objects

Put each property on its own line when an object is hard to read on one line. The rule reports a single-line object when it:

- has three or more properties
- contains another non-empty object
- is the value of a property and has two or more properties itself

Type literals are reported from three members. Types of destructured parameters are ignored, because Prettier collapses
them again.

The rule is fixable. The fix adds a line break after the opening brace. Prettier then keeps the object expanded and puts
each property on its own line, so run Prettier after ESLint.

```javascript
// Incorrect
const config = { jsx: { runtime: 'automatic', importSource: 'preact' } }

// Correct
const config = {
  jsx: {
    runtime: 'automatic',
    importSource: 'preact',
  },
}
```

_eslint.config.js_

```javascript
export default {
  rules: {
    'fluxuator/expand-objects': 'warn',
  },
}
```

---

[Back to custom rules](../../../docs/CONFIGURATION.md#custom-rules)
