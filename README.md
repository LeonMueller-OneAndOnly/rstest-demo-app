# Rstest Demo App

This project is a compact demo workspace that uses `@rstest/core` with many test files and test styles.

## Commands

- `npm test` - run rstest in default mode.
- `npm run test:run` - run tests once.
- `npm run test:watch` - run in watch mode.
- `npm run test:coverage` - run tests with Istanbul coverage.

## Notes

- Coverage is configured in `rstest.config.ts` using provider `istanbul`.
- Reports are written to `coverage/`.
