export function toNumber(val: number | string | undefined | null): number | undefined {
  if (val === undefined || val === null) return undefined
  const n = Number(val)
  if (Number.isNaN(n)) throw new Error(`Invalid numeric value: ${val}`)
  return n
}

export function formatToTwoDecimals(val: number | string | undefined | null) {
  const validatedNumber = toNumber(val)
  return Number(validatedNumber).toFixed(2)
}
