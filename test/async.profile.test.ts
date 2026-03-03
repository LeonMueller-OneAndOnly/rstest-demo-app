import { describe, expect, test } from '@rstest/core';
import { fetchProfileById, listProfiles } from '../src/async-utils';

describe('profile data access', () => {
  test('fetches an existing profile', async () => {
    const profile = await fetchProfileById('u-100');

    expect(profile.id).toBe('u-100');
    expect(profile.displayName).toBe('Ada Lovelace');
    expect(profile.active).toBe(true);
  });

  test('returns cloned profile objects to avoid accidental mutations', async () => {
    const first = await fetchProfileById('u-200');
    first.displayName = 'Changed Name';

    const second = await fetchProfileById('u-200');
    expect(second.displayName).toBe('Grace Hopper');
  });

  test('throws for unknown profile id', async () => {
    try {
      await fetchProfileById('u-999');
      throw new Error('Expected missing profile to throw');
    } catch (error) {
      expect((error as Error).message).toContain('Profile not found');
    }
  });

  test('lists profiles in stable id order', async () => {
    const profiles = await listProfiles();
    expect(profiles.map((profile) => profile.id)).toEqual(['u-100', 'u-200', 'u-300']);
  });
});
