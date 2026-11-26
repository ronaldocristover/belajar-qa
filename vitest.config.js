import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['src/**/*.test.{js,ts}', 'tests/api/**/*.test.{js,ts}'],
    exclude: ['e2e/**'],
    environment: 'node'
  }
})

