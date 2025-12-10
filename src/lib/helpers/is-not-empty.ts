type Falsy = false | 0 | '' | null | undefined
type EmptyObject = Record<PropertyKey, never>

/**
 * Type Guard to check if a value is NOT null, undefined, an empty string, an empty array, or an empty object.
 * When this function returns true, TypeScript narrows the type of 'value' to be non-empty.
 */
export function isNotEmpty<T>(value: T): value is Exclude<T, Falsy | EmptyObject | []> {
  // 1. Check for null and undefined
  if (value === null || typeof value === 'undefined') {
    return false
  }

  // 2. Check for the empty string
  if (typeof value === 'string' && value === '') {
    return false
  }

  // 3. Check for empty arrays
  if (Array.isArray(value) && value.length === 0) {
    return false
  }

  // 4. Check for empty objects (must be handled after null/array checks)
  // The type assertion `value as object` is needed because TypeScript still sees T, not object,
  // but we know `typeof value === "object"` is true here.
  if (typeof value === 'object' && Object.keys(value as object).length === 0) {
    return false
  }

  // If none of the 'empty' conditions were met, the value is considered not empty.
  return true
}
