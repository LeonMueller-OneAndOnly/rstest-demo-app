import { describe, expect, test } from '@rstest/core';
import { chunk, groupBy, partition, uniquePreserveOrder } from '../src/collections';

describe('collections edge cases', () => {
  test('throws when chunk size is invalid', () => {
    expect(() => chunk([1, 2, 3], 0)).toThrow(RangeError);
    expect(() => chunk([1, 2, 3], -2)).toThrow(RangeError);
    expect(() => chunk([1, 2, 3], 1.2)).toThrow(RangeError);
  });

  test('handles empty arrays safely', () => {
    expect(chunk([], 2)).toEqual([]);
    expect(groupBy([], () => 'x')).toEqual({});
    expect(partition([], () => true)).toEqual([[], []]);
  });

  test('deduplicates object references, not deep values', () => {
    const shared = { id: 'x' };
    const alsoShared = shared;
    const equalByValue = { id: 'x' };

    const result = uniquePreserveOrder([shared, alsoShared, equalByValue]);
    expect(result.length).toBe(2);
    expect(result[0]).toBe(shared);
    expect(result[1]).toBe(equalByValue);
  });
});
