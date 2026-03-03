import { describe, expect, test } from '@rstest/core';
import {
  add,
  capitalizeWords,
  fetchProfileById,
  groupBy,
  isPrime,
  listProfiles,
  mean,
  uniquePreserveOrder,
} from '../src/index';

describe('integration smoke checks', () => {
  test('combines multiple utility modules in one flow', async () => {
    const profile = await fetchProfileById('u-100');
    const title = capitalizeWords(profile.displayName);
    const values = uniquePreserveOrder([2, 2, 3, 5, 5, 7]);

    expect(title).toBe('Ada Lovelace');
    expect(values.filter((value) => isPrime(value))).toEqual([2, 3, 5, 7]);
    expect(mean(values)).toBeCloseTo(4.25, 5);
    expect(add(...values)).toBe(17);
  });

  test('groups fetched profiles by active status', async () => {
    const profiles = await listProfiles();
    const grouped = groupBy(profiles, (profile) => String(profile.active));

    expect(grouped.true.map((profile) => profile.id)).toEqual(['u-100', 'u-200']);
    expect(grouped.false.map((profile) => profile.id)).toEqual(['u-300']);
  });
});
