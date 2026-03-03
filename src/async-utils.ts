export type Profile = {
  id: string;
  displayName: string;
  active: boolean;
};

const profiles: Record<string, Profile> = {
  'u-100': { id: 'u-100', displayName: 'Ada Lovelace', active: true },
  'u-200': { id: 'u-200', displayName: 'Grace Hopper', active: true },
  'u-300': { id: 'u-300', displayName: 'Linus Torvalds', active: false },
};

export function wait(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function retry<T>(operation: () => Promise<T>, attempts = 3, waitMs = 0): Promise<T> {
  if (!Number.isInteger(attempts) || attempts < 1) {
    throw new RangeError('Attempts must be a positive integer');
  }

  let lastError: unknown;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (attempt === attempts) {
        break;
      }

      if (waitMs > 0) {
        await wait(waitMs);
      }
    }
  }

  if (lastError instanceof Error) {
    throw lastError;
  }

  throw new Error('Retry failed with unknown error');
}

export async function fetchProfileById(id: string): Promise<Profile> {
  await wait(1);

  const profile = profiles[id];
  if (!profile) {
    throw new Error(`Profile not found for id: ${id}`);
  }

  return { ...profile };
}

export async function listProfiles(): Promise<Profile[]> {
  await wait(1);

  return Object.values(profiles)
    .map((profile) => ({ ...profile }))
    .sort((a, b) => a.id.localeCompare(b.id));
}
