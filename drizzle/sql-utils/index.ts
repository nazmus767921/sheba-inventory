import { sql } from 'drizzle-orm'

// create a small helper
export function lower<T>(col: T) {
  return sql`lower(${col})`
}
