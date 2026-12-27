import * as fc from 'fast-check'
import path from 'node:path'

import { getPathsDepthDiff, getRelativePath } from './path.utils.js'

describe('path.utils', () => {
  describe(getRelativePath, () => {
    const dataset = [
      {
        sourcePath: './index.ts',
        targetPath: './file.ts',
        expected: './file.ts',
      },
      {
        sourcePath: '/dir1/dir2/index.ts',
        targetPath: '/dir1/dir2/file.ts',
        expected: './file.ts',
      },
      {
        sourcePath: './dir/index.ts',
        targetPath: './file.ts',
        expected: '../file.ts',
      },
      {
        sourcePath: './src/dir1/file.ts',
        targetPath: './src/dir2/file.ts',
        expected: '../dir2/file.ts',
      },
      {
        sourcePath: './src/dir1/dir2/dir/3file.ts',
        targetPath: './file.ts',
        expected: '../../../../file.ts',
      },
    ]

    it.each(dataset)('compare "$sourcePath" with "$targetPath"', ({ sourcePath, targetPath, expected }) => {
      const result = getRelativePath(sourcePath, targetPath)

      expect(result).toBe(expected)
    })
  })

  describe(getPathsDepthDiff, () => {
    const dataset = [
      {
        currentFile: './index.ts',
        importedFile: './file.ts',
        expected: 0,
      },
      {
        currentFile: '/dir1/dir2/index.ts',
        importedFile: '/dir1/dir2/file.ts',
        expected: 0,
      },
      {
        currentFile: './dir/index.ts',
        importedFile: './file.ts',
        expected: 1,
      },
      {
        currentFile: './src/dir1/file.ts',
        importedFile: './src/dir2/file.ts',
        expected: 1,
      },
      {
        currentFile: './src/dir1/dir2/dir/3file.ts',
        importedFile: './file.ts',
        expected: 4,
      },
    ]

    it.each(dataset)('compare "$currentFile" with "$importedFile"', ({ currentFile, importedFile, expected }) => {
      const result = getPathsDepthDiff(currentFile, importedFile)

      expect(result).toBe(expected)
    })
  })
})

describe('path.utils properties', () => {
  // Dots are frequent on purpose: `.env` and `...` are names, not relative path markers
  const segment = fc.stringMatching(/^[a-z.]{1,4}$/).filter((name) => name !== '.' && name !== '..')
  const segments = fc.array(segment, { maxLength: 4 })
  const toPath = (...parts: string[]) => path.resolve('/', ...parts)

  it('returns a relative specifier that resolves back to the target', async () => {
    await fc.assert(
      fc.property(segments, segment, segments, (sourceDir, fileName, target) => {
        const sourcePath = toPath(...sourceDir, fileName)
        const result = getRelativePath(sourcePath, toPath(...target))

        expect(result).toMatch(/^\.\.?(\/|$)/)
        expect(path.resolve(path.dirname(sourcePath), result)).toBe(toPath(...target))
      })
    )
  })

  it('counts the directories between the current file and the closest common one', async () => {
    await fc.assert(
      fc.property(segments, segments, segments, segment, (common, currentOnly, importedOnly, fileName) => {
        // Otherwise the two paths share more than `common`
        fc.pre(currentOnly.length === 0 || currentOnly[0] !== importedOnly[0])

        const currentFile = toPath(...common, ...currentOnly, fileName)

        expect(getPathsDepthDiff(currentFile, toPath(...common, ...importedOnly))).toBe(currentOnly.length)
      })
    )
  })
})
