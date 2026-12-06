import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    root: './',
    include: ['tests/**/*.spec.ts'],
    globals: true,
    pool: 'forks',
    testTimeout: 30000,
    typecheck: {
      enabled: true,
      include: ['tests/**/*.spec-d.ts'],
      tsconfig: './tsconfig.spec.json',
    },
    projects: [
      {
        test: {
          name: 'unit',
          include: ['tests/unit/**/*.spec.ts'],
        },
      },
      {
        test: {
          name: 'e2e',
          include: ['tests/e2e/**/*.e2e.spec.ts'],
        },
      },
      {
        test: {
          name: 'regression',
          include: ['tests/regression/**/*.regression.spec.ts'],
        },
      },
    ],
  },
})
