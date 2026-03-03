import { describe, expect, test } from '@rstest/core';
import { capitalizeWords, kebabCase, truncate } from '../src/strings';

describe('string formatting', () => {
  test('capitalizes every word and normalizes spacing', () => {
    expect(capitalizeWords('  hEllo   WOrld  ')).toBe('Hello World');
  });

  test('returns empty string for blank input', () => {
    expect(capitalizeWords('   ')).toBe('');
  });

  test('converts mixed input to kebab-case', () => {
    expect(kebabCase('helloWorld Example_name')).toBe('hello-world-example-name');
    expect(kebabCase('  multiple   spaces  here ')).toBe('multiple-spaces-here');
  });

  test('truncates text with default suffix', () => {
    expect(truncate('Rstest makes testing fast', 12)).toBe('Rstest ma...');
  });

  test('truncates text with custom suffix', () => {
    expect(truncate('abcdefghijklmnop', 10, '..')).toBe('abcdefgh..');
  });

  test('returns original string when truncation is not needed', () => {
    expect(truncate('short', 10)).toBe('short');
  });
});
