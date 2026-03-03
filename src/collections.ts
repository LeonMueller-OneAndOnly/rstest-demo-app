export function uniquePreserveOrder<T>(values: T[]): T[] {
  const seen = new Set<T>();
  const result: T[] = [];

  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }

  return result;
}

export function groupBy<T>(values: T[], getKey: (value: T) => string): Record<string, T[]> {
  return values.reduce<Record<string, T[]>>((groups, value) => {
    const key = getKey(value);
    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(value);
    return groups;
  }, {});
}

export function chunk<T>(values: T[], size: number): T[][] {
  if (!Number.isInteger(size) || size <= 0) {
    throw new RangeError('Chunk size must be a positive integer');
  }

  const result: T[][] = [];
  for (let i = 0; i < values.length; i += size) {
    result.push(values.slice(i, i + size));
  }

  return result;
}

export function sortByNumber<T>(values: T[], select: (value: T) => number, descending = false): T[] {
  const copy = [...values];
  copy.sort((a, b) => select(a) - select(b));
  return descending ? copy.reverse() : copy;
}

export function partition<T>(values: T[], predicate: (value: T) => boolean): [T[], T[]] {
  const passed: T[] = [];
  const failed: T[] = [];

  for (const value of values) {
    if (predicate(value)) {
      passed.push(value);
    } else {
      failed.push(value);
    }
  }

  return [passed, failed];
}
