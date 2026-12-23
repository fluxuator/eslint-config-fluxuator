/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function isNewExpression(node) {
  return node && node.type === 'NewExpression'
}

/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function isIdentifier(node) {
  return node && node.type === 'Identifier'
}

/**
 * @param {ASTNode} node
 * @returns {boolean}
 */
function isObjectExpression(node) {
  return node && node.type === 'ObjectExpression'
}

/**
 * Finds the variable an identifier refers to, in its own scope or an outer one
 *
 * @param {import("eslint").SourceCode} sourceCode
 * @param {ASTNode} identifier
 * @returns {import("eslint").Scope.Variable | undefined}
 */
function findVariable(sourceCode, identifier) {
  let scope = sourceCode.getScope(identifier)

  while (scope) {
    const variable = scope.set.get(identifier.name)

    if (variable) {
      return variable
    }

    scope = scope.upper
  }
}

export { findVariable, isIdentifier, isNewExpression, isObjectExpression }
