import { describe, expect, it } from 'vitest';

import { isJsonValue } from '../../../packages/contracts/src/index.js';

describe('isJsonValue', () => {
  it.each([
    null,
    true,
    false,
    0,
    -12,
    3.14,
    'WP Agent Arena',
    [],
    {},
    [1, 'WordPress', null],
    {
      project: 'WP Agent Arena',
      version: 1,
      enabled: true,
      metadata: {
        category: 'AI',
      },
    },
  ])('accepts valid JSON values: %#', (value) => {
    expect(isJsonValue(value)).toBe(true);
  });

  it.each([
    undefined,
    Number.NaN,
    Number.POSITIVE_INFINITY,
    Number.NEGATIVE_INFINITY,
    1n,
    Symbol('invalid'),
    () => true,
    new Date(),
  ])('rejects invalid JSON values: %#', (value) => {
    expect(isJsonValue(value)).toBe(false);
  });

  it('rejects circular references', () => {
    const cyclic: Record<string, unknown> = {};

    cyclic.self = cyclic;

    expect(isJsonValue(cyclic)).toBe(false);
  });

  it('rejects sparse arrays', () => {
    const sparse = new Array(2);

    expect(isJsonValue(sparse)).toBe(false);
  });

  it('rejects symbol properties', () => {
    const value = {
      visible: true,
      [Symbol('hidden')]: true,
    };

    expect(isJsonValue(value)).toBe(false);
  });

  it('rejects accessor properties without invoking them', () => {
    let getterCalled = false;

    const value = Object.defineProperty({}, 'secret', {
      enumerable: true,
      get() {
        getterCalled = true;
        return 'hidden';
      },
    });

    expect(isJsonValue(value)).toBe(false);
    expect(getterCalled).toBe(false);
  });

  it('allows shared references without cycles', () => {
    const shared = { id: 1 };

    const value = {
      left: shared,
      right: shared,
    };

    expect(isJsonValue(value)).toBe(true);
  });
});
