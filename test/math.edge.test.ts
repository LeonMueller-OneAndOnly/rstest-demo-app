import { describe, expect, test } from '@rstest/core';
import { clamp, divide, factorial, mean } from '../src/math';

describe('math edge cases', () => {
  test('throws on divide by zero', () => {
    expect(() => divide(5, 0)).toThrow(RangeError);
  });

  test('clamps values within bounds', () => {
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(99, 0, 10)).toBe(10);
  });

  test('throws when clamp bounds are inverted', () => {
    expect(() => clamp(5, 10, 0)).toThrow(RangeError);
  });

  test('computes factorial for common values', () => {
    expect(factorial(0)).toBe(1);
    expect(factorial(1)).toBe(1);
    expect(factorial(5)).toBe(120);
  });

  test('factorial validates input type and range', () => {
    expect(() => factorial(-1)).toThrow(RangeError);
    expect(() => factorial(1.5)).toThrow(TypeError);
  });

  test('computes arithmetic mean for non-empty array', () => {
    expect(mean([2, 4, 6, 8])).toBe(5);
  });

  test('throws when mean receives empty array', () => {
    expect(() => mean([])).toThrow('Cannot compute mean for empty array');
  });
});
