import { describe, expect, test } from '@rstest/core';
import { add, divide, isPrime, multiply, subtract } from '../src/math';

describe('math basic operations', () => {
  test('adds a variable number of values', () => {
    expect(add()).toBe(0);
    expect(add(2, 3, 4)).toBe(9);
  });

  test('subtracts values from an initial value', () => {
    expect(subtract(10, 3, 2)).toBe(5);
  });

  test('multiplies values and supports identity', () => {
    expect(multiply()).toBe(1);
    expect(multiply(2, 3, 5)).toBe(30);
  });

  test('divides values and preserves decimal precision', () => {
    expect(divide(10, 4)).toBeCloseTo(2.5, 5);
  });
});

describe('isPrime checks', () => {
  const cases: Array<[number, boolean]> = [
    [0, false],
    [1, false],
    [2, true],
    [3, true],
    [4, false],
    [29, true],
    [35, false],
  ];

  for (const [input, expected] of cases) {
    test(`isPrime(${input}) -> ${expected}`, () => {
      expect(isPrime(input)).toBe(expected);
    });
  }
});
