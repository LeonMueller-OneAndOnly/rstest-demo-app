import { defineConfig } from '@rstest/core';

export default defineConfig({
  coverage: {
    provider: 'istanbul',
    include: ['src/**/*.ts'],
    exclude: ['src/index.ts'],
    reporters: ['text', 'html', 'json', 'lcov'],
    reportsDirectory: './coverage',
    clean: true,
    reportOnFailure: true,
    thresholds: {
      statements: 90,
      functions: 90,
      branches: 85,
      lines: 90,
    },
  },
});
