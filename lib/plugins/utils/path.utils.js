import path from 'path'

function getRelativePath(sourcePath, targetPath) {
  const relativePath = path.relative(path.dirname(sourcePath), targetPath)

  // A leading dot is not enough: `.storybook/main.js` needs `./` too, or it reads as a package name
  return /^\.\.(\/|$)/.test(relativePath) ? relativePath : `./${relativePath}`
}

/**
 * Checks if two paths are in the same directory or have the same depth.
 *
 * @param {string} currentFile
 * @param {string} importedFile
 *
 * @returns {number}
 */
function getPathsDepthDiff(currentFile, importedFile) {
  return getRelativePath(currentFile, importedFile)
    .split('/')
    .filter((segment) => segment === '..').length
}

export { getPathsDepthDiff, getRelativePath }
