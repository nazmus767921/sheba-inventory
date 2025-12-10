import { createInsertSchema } from 'drizzle-zod'
import { medicines } from '../index'

const newMedicineSchema = createInsertSchema(medicines)

export { newMedicineSchema }
