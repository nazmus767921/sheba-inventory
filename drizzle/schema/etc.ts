import { cuid2 } from 'drizzle-cuid2/postgres'
import { timestamp } from 'drizzle-orm/pg-core'

// columns.helpers.ts
export const rowTimeStamps = {
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at')
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date())
}

export const rowIdentity = {
  id: cuid2('id').defaultRandom().primaryKey()
}

export const rowMeta = {
  ...rowIdentity,
  ...rowTimeStamps
}
