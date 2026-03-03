export function capitalizeWords(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .map((word) => {
      if (word.length === 0) {
        return '';
      }

      return `${word[0].toUpperCase()}${word.slice(1).toLowerCase()}`;
    })
    .join(' ');
}

export function kebabCase(input: string): string {
  return input
    .trim()
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .toLowerCase();
}

export function truncate(input: string, maxLength: number, suffix = '...'): string {
  if (maxLength <= suffix.length) {
    throw new RangeError('maxLength must be greater than suffix length');
  }

  if (input.length <= maxLength) {
    return input;
  }

  return `${input.slice(0, maxLength - suffix.length)}${suffix}`;
}

export function isPalindrome(input: string): boolean {
  const normalized = input.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = normalized.split('').reverse().join('');
  return normalized.length > 0 && normalized === reversed;
}

export function countWords(input: string): number {
  const matches = input.trim().match(/[a-z0-9']+/gi);
  return matches ? matches.length : 0;
}
