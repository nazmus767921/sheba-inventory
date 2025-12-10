/**
 * Sanitizes an input change event to return a number or null.
 * * @param {object} e The React change event object.
 * @returns {number | null} The numeric value, or null if the input is empty.
 */
export const sanitizeNumberInput = (e: React.ChangeEvent<HTMLInputElement>): number | null => {
  // 1. Get the raw string value to check for emptiness.
  const stringValue = e.target.value

  if (stringValue === '') {
    // If the user clears the input, return null.
    // This is ideal for clearing a number field in state.
    return null
  }

  // 2. Use valueAsNumber to handle the conversion.
  // This is useful for <input type="number"> elements.
  const numericValue = e.target.valueAsNumber

  // Optional: Return null if the converted value is NaN (e.g., if the user types 'abc'
  // in a text input, though type="number" usually prevents this).
  if (Number.isNaN(numericValue)) {
    return null
  }

  // 3. Return the valid number.
  return numericValue
}
