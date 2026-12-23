import { RuleTester } from 'eslint'
import tseslint from 'typescript-eslint'

import expandObjectsRule from './expand-objects.rule.js'

const errors = [{ messageId: 'expand' }]

/** @type {import("eslint").RuleTester} */
const ruleTester = new RuleTester({
  languageOptions: { parser: tseslint.parser },
})

ruleTester.run('expand-objects', expandObjectsRule, {
  valid: [
    'const a = {}',
    'const a = { b: 1, c: 2 }',
    'const a = { b: { c: 1 }.c }',
    'const a = { b: {} }',
    'const a = {\n b: 1, c: 2, d: 3 }',
    'const { a, b, c } = d',
    'type A = { a: string; b: string }',
    'function a({ b, c, d }: { b: string; c: string; d: string }) {}',
  ],
  invalid: [
    {
      code: 'const a = { b: 1, c: 2, d: 3 }',
      output: 'const a = {\n b: 1, c: 2, d: 3 }',
      errors,
    },
    {
      code: 'const a = { b: { c: 1 } }',
      output: 'const a = {\n b: { c: 1 } }',
      errors,
    },
    {
      code: 'const a = {\n b: { c: 1, d: 2 } }',
      output: 'const a = {\n b: {\n c: 1, d: 2 } }',
      errors,
    },
    {
      code: 'const a = { /* b */ b: 1, c: 2, d: 3 }',
      output: 'const a = {\n /* b */ b: 1, c: 2, d: 3 }',
      errors,
    },
    {
      code: 'type A = { a: string; b: string; c: string }',
      output: 'type A = {\n a: string; b: string; c: string }',
      errors,
    },
  ],
})
