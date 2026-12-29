export type JsonPrimitive = string | number | boolean | null;

export type JsonArray = readonly JsonValue[];

export type JsonObject = {
  readonly [key: string]: JsonValue;
};

export type JsonValue = JsonPrimitive | JsonArray | JsonObject;

/**
 * Checks whether a value contains only supported JSON data.
 *
 * Rejects:
 * - Undefined, functions, symbols and bigint values.
 * - NaN and infinite numbers.
 * - Circular references.
 * - Non-plain objects.
 * - Sparse arrays, accessors and symbol properties.
 *
 * Shared references are allowed when they do not form a cycle.
 */
export function isJsonValue(value: unknown): value is JsonValue {
  const ancestors = new WeakSet<object>();

  const visit = (candidate: unknown): boolean => {
    if (candidate === null || typeof candidate === 'string' || typeof candidate === 'boolean') {
      return true;
    }

    if (typeof candidate === 'number') {
      return Number.isFinite(candidate);
    }

    if (typeof candidate !== 'object') {
      return false;
    }

    if (ancestors.has(candidate)) {
      return false;
    }

    ancestors.add(candidate);

    try {
      if (Array.isArray(candidate)) {
        const keys = Reflect.ownKeys(candidate);

        for (const key of keys) {
          if (key === 'length') {
            continue;
          }

          if (typeof key !== 'string') {
            return false;
          }

          const index = Number(key);

          if (
            !Number.isInteger(index) ||
            index < 0 ||
            index >= candidate.length ||
            String(index) !== key
          ) {
            return false;
          }
        }

        for (let index = 0; index < candidate.length; index += 1) {
          const descriptor = Object.getOwnPropertyDescriptor(candidate, String(index));

          if (
            !descriptor ||
            !descriptor.enumerable ||
            !('value' in descriptor) ||
            !visit(descriptor.value)
          ) {
            return false;
          }
        }

        return true;
      }

      const prototype = Reflect.getPrototypeOf(candidate);

      if (prototype !== Object.prototype && prototype !== null) {
        return false;
      }

      for (const key of Reflect.ownKeys(candidate)) {
        if (typeof key !== 'string') {
          return false;
        }

        const descriptor = Object.getOwnPropertyDescriptor(candidate, key);

        if (
          !descriptor ||
          !descriptor.enumerable ||
          !('value' in descriptor) ||
          !visit(descriptor.value)
        ) {
          return false;
        }
      }

      return true;
    } finally {
      ancestors.delete(candidate);
    }
  };

  try {
    return visit(value);
  } catch {
    return false;
  }
}
