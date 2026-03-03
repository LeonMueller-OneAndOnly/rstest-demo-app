import { describe, expect, test } from '@rstest/core';
import { retry } from '../src/async-utils';

describe('retry helper', () => {
  test('retries until the operation succeeds', async () => {
    let attempts = 0;

    const value = await retry(async () => {
      attempts += 1;
      if (attempts < 3) {
        throw new Error('Temporary failure');
      }

      return 'ok';
    }, 3);

    expect(value).toBe('ok');
    expect(attempts).toBe(3);
  });

  test('throws the final error when attempts are exhausted', async () => {
    let attempts = 0;

    try {
      await retry(async () => {
        attempts += 1;
        throw new Error('Always failing');
      }, 2);
      throw new Error('Expected retry to throw');
    } catch (error) {
      expect((error as Error).message).toBe('Always failing');
      expect(attempts).toBe(2);
    }
  });

  test('validates attempt count', async () => {
    try {
      await retry(async () => 1, 0);
      throw new Error('Expected attempt validation to throw');
    } catch (error) {
      expect(error).toBeInstanceOf(RangeError);
    }
  });

  test('supports waitMs between retries', async () => {
    let attempts = 0;

    const value = await retry(async () => {
      attempts += 1;
      if (attempts === 1) {
        throw new Error('Not yet');
      }
      return 'done';
    }, 2, 1);

    expect(value).toBe('done');
    expect(attempts).toBe(2);
  });

  test('normalizes non-Error failures', async () => {
    try {
      await retry(async () => {
        throw 'bad failure';
      }, 1);
      throw new Error('Expected retry to throw');
    } catch (error) {
      expect((error as Error).message).toBe('Retry failed with unknown error');
    }
  });
});
