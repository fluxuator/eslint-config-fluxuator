/**
 * Smoke test: ensure the react rules do not include type-aware rules that
 * would crash ESLint for consumers without parserOptions.project.
 *
 * Background: @eslint-react's `react/no-unused-props` (and several siblings)
 * require type information (parserOptions.project). If any of these rules are
 * active in the shared react config, ESLint hard-crashes for consumers with:
 *   "Error while loading rule 'react/no-unused-props': You have used a rule
 *    which requires type information, but don't have parserOptions set..."
 *
 * Chosen approach: rule-key assertion on the merged /react config (not real-lint).
 *
 * Rationale: we flatten every rules block of lib/react.js - the base overrides
 * from react.rules.js AND the remapped @eslint-react recommended preset - into a
 * single effective rule map. Any type-aware rule active anywhere in that merged
 * set crashes ESLint for all consumers of the /react config, so asserting on the
 * merged map (rather than react.rules.js alone) catches the defect class from
 * either source without standing up a full programmatic lint run.
 */

import { Linter } from 'eslint'

import reactRules from './rules/react.rules.js'
import reactConfig from './react.js'

// Merge the `rules` of every config block in the /react export into one effective
// map (later blocks win, mirroring ESLint's own cascade).
const mergedReactRules = reactConfig.reduce<Partial<Linter.RulesRecord>>(
  (acc, block) => Object.assign(acc, block.rules),
  {}
)

// These are the known type-aware rules from @eslint-react/eslint-plugin.
// Any of these appearing as an active (non-'off') rule will crash ESLint
// for any consumer that hasn't set parserOptions.project.
const TYPE_AWARE_REACT_RULES = [
  'react/no-implicit-children',
  'react/no-implicit-key',
  'react/no-implicit-ref',
  'react/no-leaked-conditional-rendering',
  'react/no-unused-props',
]

function getEffectiveSeverity(value: Linter.RuleEntry | undefined) {
  if (Array.isArray(value)) {
    return value[0]
  }

  return value
}

function isRuleActive(value: Linter.RuleEntry | undefined) {
  const sev = getEffectiveSeverity(value)

  return sev !== 'off' && sev !== 0
}

// Returns the active type-aware rules, each rendered as `key: value`, so a
// failing assertion names the offending rules and their configured severity.
function activeTypeAwareRules(rules: Partial<Linter.RulesRecord>) {
  return TYPE_AWARE_REACT_RULES.filter((key) => key in rules && isRuleActive(rules[key])).map(
    (key) => `${key}: ${JSON.stringify(rules[key])}`
  )
}

describe('react rules smoke test - no type-aware rules active', () => {
  it('loads react.rules.js without error', () => {
    expect(reactRules).toBeDefined()
    expect(typeof reactRules).toBe('object')
  })

  it('does not activate any known type-aware rule in the base overrides', () => {
    // Active type-aware rules would crash ESLint for consumers without parserOptions.project.
    expect(activeTypeAwareRules(reactRules)).toEqual([])
  })

  it('does not activate any known type-aware rule in the merged /react config', () => {
    // Covers the remapped @eslint-react recommended preset applied in react.js,
    // not just the react.rules.js overrides - a switch to a type-checked preset
    // would surface here and crash consumers without parserOptions.project.
    expect(activeTypeAwareRules(mergedReactRules)).toEqual([])
  })
})
