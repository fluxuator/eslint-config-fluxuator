const MIN_PROPERTIES = 3
const MIN_NESTED_PROPERTIES = 2

/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function isFilledObject(node) {
  return node?.type === 'ObjectExpression' && node.properties.length > 0
}

/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function shouldExpand(node) {
  if (node.type === 'TSTypeLiteral') {
    return node.members.length >= MIN_PROPERTIES
  }

  const isNested = node.parent.type === 'Property' && node.parent.value === node

  return (
    node.properties.length >= (isNested ? MIN_NESTED_PROPERTIES : MIN_PROPERTIES) ||
    node.properties.some((property) => isFilledObject(property.value))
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
      // Prettier collapses the type of a destructured parameter again, so reporting it would never settle.
      if (node.parent.parent?.type === 'ObjectPattern') {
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
