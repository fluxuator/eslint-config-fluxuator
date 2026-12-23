import { isObjectExpression } from '../utils/ast.utils.js'

const MIN_PROPERTIES = 3
const MIN_NESTED_PROPERTIES = 2
const MAX_INLINE_DEPTH = 2

/**
 * Counts how many object literals are nested directly in each other, including the node itself
 *
 * @param {ASTNode} node
 * @returns {number}
 */
function getDepth(node) {
  const { parent } = node
  const isNested = parent.type === 'Property' && parent.value === node

  return isNested ? getDepth(parent.parent) + 1 : 1
}

/**
 * Prettier collapses the type of a destructured parameter, and of a function's only parameter
 *
 * @param {ASTNode} node
 * @returns {boolean}
 */
function isCollapsedByPrettier(node) {
  const parameter = node.parent.type === 'TSTypeAnnotation' ? node.parent.parent : null

  return parameter?.type === 'ObjectPattern' || parameter?.parent?.params?.length === 1
}

/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function shouldExpand(node) {
  if (node.type === 'TSTypeLiteral') {
    return node.members.length >= MIN_PROPERTIES
  }

  if (node.properties.length === 0) {
    return false
  }

  const depth = getDepth(node)

  return (
    depth > MAX_INLINE_DEPTH ||
    node.properties.length >= (depth > 1 ? MIN_NESTED_PROPERTIES : MIN_PROPERTIES) ||
    node.properties.some((property) => isObjectExpression(property.value) && property.value.properties.length > 0)
  )
}

/** @type {import("eslint").Rule.RuleModule} */
export default {
  meta: {
    type: 'layout',
    fixable: 'whitespace',
    messages: {
      expand: 'Put each property of this object on its own line.',
    },
    schema: [],
  },

  /**
   * @param {import("eslint").Rule.RuleContext} context
   *
   * @returns {import("eslint").Rule.NodeListener}
   */
  create(context) {
    function check(node) {
      // Reporting a type that Prettier collapses again would never settle
      if (isCollapsedByPrettier(node)) {
        return
      }

      const brace = context.sourceCode.getFirstToken(node)
      const next = context.sourceCode.getTokenAfter(brace, { includeComments: true })

      if (brace.loc.end.line !== next.loc.start.line || !shouldExpand(node)) {
        return
      }

      context.report({
        node,
        messageId: 'expand',
        fix: (fixer) => fixer.insertTextAfter(brace, '\n'),
      })
    }

    return {
      ObjectExpression: check,
      TSTypeLiteral: check,
    }
  },
}
