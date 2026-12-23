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
    { name: 'empty object', code: 'const a = {}' },
    { name: 'two properties', code: 'const a = { b: 1, c: 2 }' },
    { name: 'two properties inside an array', code: "const a = [{ value: 'b', label: 'c' }]" },
    { name: 'nested object with one property on an open object', code: 'const a = {\n b: { c: 1 } }' },
    { name: 'empty object on the third level', code: 'const a = {\n b: {\n c: {} } }' },
    { name: 'depth starts again inside a call', code: 'const a = {\n b: {\n c: d({ e: 1 }) } }' },
    { name: 'empty nested object', code: 'const a = { b: {} }' },
    { name: 'already expanded object', code: 'const a = {\n b: 1, c: 2, d: 3 }' },
    { name: 'destructuring pattern', code: 'const { a, b, c } = d' },
    { name: 'type literal with two members', code: 'type A = { a: string; b: string }' },
    { name: 'interface', code: 'interface A { a: string; b: string; c: string }' },
    {
      name: 'type of the only parameter',
      code: 'function a(b: { c: string; d: string; e: string }) {}',
    },
    {
      name: 'type of the only parameter in a function type',
      code: 'type A = (b: { c: string; d: string; e: string }) => void',
    },
    {
      name: 'type of a destructured parameter',
      code: 'function a({ b, c, d }: { b: string; c: string; d: string }) {}',
    },
  ],
  invalid: [
    {
      name: 'three properties',
      code: 'const a = { b: 1, c: 2, d: 3 }',
      output: 'const a = {\n b: 1, c: 2, d: 3 }',
      errors,
    },
    {
      name: 'spread and method count as properties',
      code: 'const a = { ...b, c: 1, d() {} }',
      output: 'const a = {\n ...b, c: 1, d() {} }',
      errors,
    },
    {
      name: 'object passed as an argument',
      code: 'a({ b: 1, c: 2, d: 3 })',
      output: 'a({\n b: 1, c: 2, d: 3 })',
      errors,
    },
    {
      name: 'object that contains a filled object',
      code: 'const a = { b: { c: 1 } }',
      output: 'const a = {\n b: { c: 1 } }',
      errors,
    },
    {
      name: 'nested object with two properties',
      code: 'const a = {\n b: { c: 1, d: 2 } }',
      output: 'const a = {\n b: {\n c: 1, d: 2 } }',
      errors,
    },
    {
      name: 'outer and nested object together',
      code: 'const a = { b: { c: 1, d: 2 } }',
      output: 'const a = {\n b: {\n c: 1, d: 2 } }',
      errors: [...errors, ...errors],
    },
    {
      name: 'object with one property on the third level',
      code: 'const a = {\n b: {\n c: { d: 1 } } }',
      output: 'const a = {\n b: {\n c: {\n d: 1 } } }',
      errors,
    },
    {
      name: 'type of one of several parameters',
      code: 'function a(b: { c: string; d: string; e: string }, f: number) {}',
      output: 'function a(b: {\n c: string; d: string; e: string }, f: number) {}',
      errors,
    },
    {
      name: 'comment after the brace is kept',
      code: 'const a = { /* b */ b: 1, c: 2, d: 3 }',
      output: 'const a = {\n /* b */ b: 1, c: 2, d: 3 }',
      errors,
    },
    {
      name: 'type literal with three members',
      code: 'type A = { a: string; b: string; c: string }',
      output: 'type A = {\n a: string; b: string; c: string }',
      errors,
    },
  ],
})
