import { describe, expect, test } from '@rstest/core';
import { chunk, groupBy, partition, sortByNumber, uniquePreserveOrder } from '../src/collections';

type Item = {
  id: string;
  score: number;
  category: string;
};

const items: Item[] = [
  { id: 'a', score: 8, category: 'core' },
  { id: 'b', score: 3, category: 'plugin' },
  { id: 'c', score: 5, category: 'core' },
  { id: 'd', score: 9, category: 'plugin' },
];

describe('collections basic behaviors', () => {
  test('removes duplicates while preserving first-seen order', () => {
    expect(uniquePreserveOrder([2, 1, 2, 3, 1, 4])).toEqual([2, 1, 3, 4]);
  });

  test('groups records by a computed key', () => {
    const grouped = groupBy(items, (item) => item.category);
    expect(Object.keys(grouped).sort()).toEqual(['core', 'plugin']);
    expect(grouped.core.map((item) => item.id)).toEqual(['a', 'c']);
    expect(grouped.plugin.map((item) => item.id)).toEqual(['b', 'd']);
  });

  test('splits values into fixed-size chunks', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
  });

  test('sorts by numeric selector in ascending and descending order', () => {
    const asc = sortByNumber(items, (item) => item.score).map((item) => item.id);
    const desc = sortByNumber(items, (item) => item.score, true).map((item) => item.id);

    expect(asc).toEqual(['b', 'c', 'a', 'd']);
    expect(desc).toEqual(['d', 'a', 'c', 'b']);
  });

  test('partitions based on a predicate', () => {
    const [active, inactive] = partition(items, (item) => item.score >= 6);

    expect(active.map((item) => item.id)).toEqual(['a', 'd']);
    expect(inactive.map((item) => item.id)).toEqual(['b', 'c']);
  });
});
