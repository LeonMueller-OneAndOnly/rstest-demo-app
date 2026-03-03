import { describe, expect, test } from '@rstest/core';

describe('core assertion examples', () => {
  test('matches object and array expectations', () => {
    const payload = {
      name: 'rstest-demo',
      features: ['watch', 'coverage', 'typescript'],
      stats: {
        tests: 42,
        passing: 42,
      },
    };

    expect(payload).toMatchObject({
      name: 'rstest-demo',
      stats: { passing: 42 },
    });
    expect(payload.features).toContain('coverage');
    expect(payload.features.length).toBeGreaterThan(2);
  });

  test('compares numbers with precision matcher', () => {
    expect(0.1 + 0.2).toBeCloseTo(0.3, 5);
  });

  test('checks nullish and boolean expectations', () => {
    const value: string | null = null;
    const featureFlag = true;

    expect(value).toBeNull();
    expect(featureFlag).toBeTruthy();
    expect(!featureFlag).toBeFalsy();
  });
});
