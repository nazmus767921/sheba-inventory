// Regular expression to check if the character is a digit or an operator
// \d: Matches any digit (0-9)
// [-+*/]: Matches the specific operators
const isInvalidInitialChar = (char: string) => /\d|[-+*/]/.test(char)

/**
 * Generates the initials (up to 2 characters) from a full name string.
 * It ignores any segment that starts with a number or operator (+, -, *, /).
 *
 * @param name The full name string (e.g., "Nux Vom 300 Plus").
 * @returns The first two valid initials (e.g., "NV"). Returns an empty string for invalid input.
 */
export function getNameInitials(name: string): string {
  if (typeof name !== 'string') {
    return ''
  }

  const nameSegments = name.trim().split(/\s+/)

  const initials = nameSegments
    .filter((segment) => {
      if (segment.length === 0) {
        return false // Discard empty segments
      }
      const firstChar = segment.charAt(0)
      return !isInvalidInitialChar(firstChar) // Keep only segments starting with a letter
    })
    .map((segment) => segment.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')

  return initials
}
