import dotenv from 'dotenv'
import { defineConfig } from 'drizzle-kit'

dotenv.config({ path: '.env.local' })

export default defineConfig({
  out: './drizzle/migrations/dev',
  schema: './drizzle/schema',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DEV_DATABASE_URL ?? ''
  }
})
