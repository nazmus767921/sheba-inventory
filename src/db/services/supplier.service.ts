'use server'

import db from '@/db'
import { ensureString, validateNonEmptyString } from '@/lib/utils'
import type { NewSupplier } from '@/types/backend'
import { suppliers } from '~/drizzle/schema'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                 BASIC CRUD                                 */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const createSupplier = async (input: NewSupplier) => {
  validateNonEmptyString(input.name, 'supplier.name')
  validateNonEmptyString(input.country, 'supplier.country')
  validateNonEmptyString(input.contact, 'supplier.contact')

  const [supplierRow] = await db
    .insert(suppliers)
    .values({
      name: input.name.trim(),
      supplierCode: ensureString(input.supplierCode),
      type: input.type ?? 'distributor',
      country: input.country.trim(),
      address: ensureString(input.address),
      email: ensureString(input.email),
      contact: input.contact.trim()
    })
    .returning({ id: suppliers.id })

  return supplierRow.id
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                         COMPLEX TRANSACTIONAL LOGIC                        */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
