import { Hono } from 'hono'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import { validator } from 'hono/validator'
import z from 'zod'
import {
  createMedicineWithVariants,
  getLowStockVariants,
  getLowStockVariantsBySupplier,
  getMedicineSummary,
  getVariantsWithSupplierStock,
  searchVariants
} from '@/db/services/medicines-service'
import { createResponse, tryCatch } from '@/lib/utils'
import type { CreateMedicineWithVariantsParams } from '@/types/backend'
import { newMedicineSchema } from '~/drizzle/schema/zod-schema'

const medicines = new Hono()

/* -------------------------------------------------------------------------- */
/*                       ZOD SCHEMA FOR QUERY VALIDATION                      */
/* -------------------------------------------------------------------------- */
const variantSearchQuery = z.object({
  name: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === '' ? undefined : v)),
  potency: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === '' ? undefined : v)),
  supplierId: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v === '' ? undefined : v)),
  lowStock: z
    .enum(['true', 'false'])
    .optional()
    .transform((v) => (v === 'true' ? true : v === 'false' ? false : undefined)),
  page: z
    .string()
    .default('1')
    .transform((v) => parseInt(v, 10)),
  limit: z
    .string()
    .default('100')
    .transform((v) => parseInt(v, 10))
})

/* -------------------------------------------------------------------------- */
/*                                    ROUTES                                 	*/
/* -------------------------------------------------------------------------- */

medicines.get(
  '/',
  validator('query', (value, c) => {
    const parsedSearchQuery = variantSearchQuery.safeParse(value)
    if (!parsedSearchQuery.success) {
      console.log('MEDICINES QUERY PARSING ERROR::', z.treeifyError(parsedSearchQuery.error))
      return c.json(createResponse.failure('Invalid query parameters'), 400)
    }

    return parsedSearchQuery.data
  }),
  async (c) => {
    const { name, potency, supplierId, lowStock, page, limit } = c.req.valid('query')

    // Step 1: Run variant search if any filter is present
    let variantIds: string[] = []
    const hasSearchFilters = name || potency || supplierId || lowStock === true

    if (hasSearchFilters) {
      const { ids } = await searchVariants({
        name,
        potency,
        supplierId,
        lowStock
      })

      variantIds = ids

      if (variantIds.length === 0) return c.json(createResponse.success([])) // If filters found no matching variants
    }

    // Step 2: If no filters, fetch baseline medicines list
    const result = await getVariantsWithSupplierStock({
      variantIds: variantIds.length ? variantIds : undefined,
      page,
      limit
    })

    return c.json(createResponse.success(result))
  }
)

/* ----------------------------- Get Low Stocks ----------------------------- */

medicines.get('/low-stock', async (c) => {
  const queryParams = c.req.query()

  if (queryParams.bySupplier && queryParams.bySupplier === 'true') {
    const result = await getLowStockVariantsBySupplier()

    const response = createResponse.success(result)
    return c.json(response)
  }

  const result = await getLowStockVariants()

  const response = createResponse.success(result)
  return c.json(response)
})

/* ------------------------------ Add Medicine ------------------------------ */

medicines.post('/create', async (c) => {
  // HACK: Currently open to public for testing purpose
  // DEBUG: This is unsafe for production and must be behind authentication
  // TODO: Add authentication and authorization and validate admin user
  const body = (await c.req.json()) as CreateMedicineWithVariantsParams

  // const parsedBody = newMedicineSchema.safeParse(medicine);

  // if (!parsedBody.success) {
  // 	console.log(
  // 		"MEDICINES ERROR:: CREATE:: ",
  // 		z.treeifyError(parsedBody.error),
  // 	);
  // 	return c.json(createResponse.failure("Invalid Medicine Data"), 400);
  // }

  const [createdRow, error] = await tryCatch(
    // TODO: USE createMedicineWithVariantsAndStock to create medicine along with variants and initial stock
    createMedicineWithVariants(body)
  )

  if (error) {
    let message: string = 'Something Went Wrong'
    let status: ContentfulStatusCode = 500

    if (error.cause) {
      switch ((error.cause as Record<string, unknown>)?.code) {
        case '23505':
          message = 'Medicine already exists!'
          status = 409
          break
      }
    }
    console.log(error)
    return c.json(createResponse.failure(message), status)
  }

  return c.json(createResponse.success(createdRow))
})

/* ------------------- Individual Medicine Summary Report ------------------- */

medicines.get('/report', async (c) => {
  const medicineId = c.req.query('medicineId')
  if (!medicineId) {
    return c.json(createResponse.failure('Medicine Id is required'), 400)
  }

  const result = await getMedicineSummary(medicineId)

  const response = createResponse.success(result)
  return c.json(response)
})

export default medicines
