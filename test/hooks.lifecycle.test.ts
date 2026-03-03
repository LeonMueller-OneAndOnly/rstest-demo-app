import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test } from '@rstest/core';

describe('hook lifecycle behavior', () => {
  const events: string[] = [];

  beforeAll(() => {
    events.push('beforeAll');
  });

  beforeEach(() => {
    events.push('beforeEach');
  });

  afterEach(() => {
    events.push('afterEach');
  });

  afterAll(() => {
    events.push('afterAll');

    expect(events[0]).toBe('beforeAll');
    expect(events[events.length - 1]).toBe('afterAll');
    expect(events.filter((event) => event === 'beforeEach').length).toBe(2);
    expect(events.filter((event) => event === 'afterEach').length).toBe(2);
    expect(events).toContain('test:alpha');
    expect(events).toContain('test:beta');
  });

  test('runs first test with hooks', () => {
    events.push('test:alpha');
    expect(events).toContain('beforeEach');
  });

  test('runs second test with hooks', () => {
    events.push('test:beta');
    expect(events).toContain('beforeEach');
  });
});

describe('state isolation with beforeEach', () => {
  let counter = 0;

  beforeEach(() => {
    counter = 10;
  });

  afterEach(() => {
    counter = 0;
  });

  test('mutates state in first test', () => {
    counter += 2;
    expect(counter).toBe(12);
  });

  test('resets state in second test', () => {
    counter -= 3;
    expect(counter).toBe(7);
  });
});
