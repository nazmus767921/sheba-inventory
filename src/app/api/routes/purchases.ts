import { Hono } from 'hono'
import InventoryService from '../../../db/services/inventory.service'
import type { NewPurchaseWithBottles } from '../../../types/backend'
import { createResponse, type FailureResponse, type SuccessResponse, tryCatch } from '../lib/utils'

const purchases = new Hono()

purchases.post('/', async (c) => {
  let response: SuccessResponse<unknown> | FailureResponse

  const supplierId: string = 'muleu44orie31pjao4ihxvfb' // kent
  const variantId: string = 'mz2tak825hhj2cbjbcb6q7tv' // Arnica Mont 200
  const bottleSizeMl: string = '450'
  const bottleCount: number = 2

  const newPurchaseWithBottles: NewPurchaseWithBottles = {
    supplierId,
    purchaseDate: new Date().toISOString(),
    totalCost: '7800.00',
    receivedDate: new Date().toISOString(),
    bottles: [
      {
        bottleSizeMl,
        supplierId,
        variantId,
        bottleCount,
        remainingMl: (bottleCount * +bottleSizeMl).toFixed(2)
      }
    ]
  }

  const [result, error] = await tryCatch(InventoryService.createPurchaseWithBottles(newPurchaseWithBottles))

  if (error) {
    response = createResponse.failure(error.message)
  } else {
    response = createResponse.success({ purchaseId: result })
  }

  return c.json(response)
})

export default purchases
