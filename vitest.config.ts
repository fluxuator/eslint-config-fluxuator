import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    clearMocks: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      // Include library files even when no test imports them.
      include: ['lib/**/*.js'],
      exclude: ['**/*.spec.{js,ts}', '**/*.eslint-spec.ts', '**/__fixtures__/**'],
      reporter: ['text-summary', 'lcov'],
      thresholds: {
        statements: 98,
        branches: 93,
        functions: 100,
        lines: 98,
      },
    },
    projects: [
      {
        test: {
          name: 'UNIT',
          globals: true,
          include: ['**/*.spec.{js,ts}'],
          exclude: ['**/node_modules/**'],
        },
      },
      {
        test: {
          name: 'ESLint',
          globals: true,
          include: ['**/*.eslint-spec.ts'],
          exclude: ['**/node_modules/**'],
        },
      },
    ],
  },
})
