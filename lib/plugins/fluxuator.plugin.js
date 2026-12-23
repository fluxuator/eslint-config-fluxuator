import expandObjectsRule from './rules/expand-objects.rule.js'
import noClassComparisonRule from './rules/no-class-comparison.rule.js'
import restrictImportPathsRule from './rules/restrict-import-paths.rule.js'

/** @type {import("eslint").ESLint.Plugin} */
export default {
  rules: {
    'expand-objects': expandObjectsRule,
    'no-class-comparison': noClassComparisonRule,
    'restrict-import-paths': restrictImportPathsRule,
  },
}
