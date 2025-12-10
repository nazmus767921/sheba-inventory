import { Hono } from 'hono'
import { validator } from 'hono/validator'
import z from 'zod'
import InventoryService from '../../../db/services/inventory.service'
import { stockStatusEnum } from '../../drizzle/schema'
import { createResponse, tryCatch } from '../lib/utils'

const stock = new Hono()

const useBottleSchema = z.object({
  usedMl: z.number(),
  usedBy: z.string().optional(),
  notes: z.string().optional()
})

stock.post(
  '/:bottleId/use',
  validator('json', (value, c) => {
    const parsed = useBottleSchema.safeParse(value)
    if (!parsed.success) {
      return c.json(createResponse.failure('Invalid request body'), 401)
    }
    return parsed.data
  }),
  async (c) => {
    const bottleId = c.req.param('bottleId')
    const { usedMl, usedBy, notes } = c.req.valid('json')

    const result = await InventoryService.useBottle(bottleId, usedMl, usedBy, notes)

    const response = createResponse.success(result)

    return c.json(response)
  }
)

const stockStatusEnumSchema = z.enum(stockStatusEnum.enumValues)

stock.post('/:bottleId/set-status', async (c) => {
  const bottleId = c.req.param('bottleId')

  const status = c.req.query('status')

  const parsedStockStatus = stockStatusEnumSchema.safeParse(status)

  if (!parsedStockStatus.success) {
    return c.json(createResponse.failure('Invalid status parameter'), 400)
  }

  const validStockStatus = parsedStockStatus.data

  const [result, error] = await tryCatch(InventoryService.setBottleStatus(bottleId, validStockStatus))

  if (error) {
    const response = createResponse.failure(error.message)
    return c.json(response, 500)
  }

  return c.json(createResponse.success(result))
})

export default stock
