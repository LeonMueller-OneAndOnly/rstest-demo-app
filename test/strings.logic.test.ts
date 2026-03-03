import { describe, expect, test } from '@rstest/core';
import { countWords, isPalindrome, truncate } from '../src/strings';

describe('string logic and guards', () => {
  test('detects palindromes while ignoring punctuation', () => {
    expect(isPalindrome('Never odd or even')).toBe(true);
    expect(isPalindrome('A man, a plan, a canal: Panama!')).toBe(true);
    expect(isPalindrome('Rstest framework')).toBe(false);
  });

  test('returns false for input without letters or digits', () => {
    expect(isPalindrome('...')).toBe(false);
  });

  test('counts words with numbers and apostrophes', () => {
    expect(countWords(`It's 2026 and rstest is solid`)).toBe(6);
  });

  test('returns zero words for empty or punctuation-only input', () => {
    expect(countWords('   ')).toBe(0);
    expect(countWords('!?.,')).toBe(0);
  });

  test('throws when maxLength is too small for suffix', () => {
    expect(() => truncate('hello', 3, '...')).toThrow(RangeError);
  });
});
