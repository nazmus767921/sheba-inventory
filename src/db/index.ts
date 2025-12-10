import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http' // ⬅️ Use 'neon-http' adapter
import * as schema from '../../drizzle/schema'

// 3. Determine the correct database URL
const database_url = process.env.NODE_ENV === 'development' ? process.env.DEV_DATABASE_URL : process.env.DATABASE_URL

if (!database_url) {
  throw new Error('No database url specified!')
}

const sql = neon(database_url)

const db = drizzle(sql, { schema })

export default db
