'use server'

import { and, eq, gte, sql } from 'drizzle-orm'
import db from '@/db'
import { dateToString, ensureString, formatToTwoDecimals, toNumber } from '@/lib/utils'
import type {
  NewPurchase,
  NewPurchaseWithBottles,
  NewStockBottle,
  NewUsageLog,
  UseBottleResult,
  UUID
} from '@/types/backend'
import { purchases, stockBottles, stockStatusEnum, usageLogs } from '~/drizzle/schema'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                 BASIC CRUD                                 */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const addStockBottle = async (input: NewStockBottle) => {
  if (!input.variantId) throw new Error('variantId required')
  if (!input.supplierId) throw new Error('supplierId required')

  const bottleSizeMl = formatToTwoDecimals(input.bottleSizeMl)
  if (!bottleSizeMl) throw new Error('bottleSizeMl required')

  // const db = createDbClient()

  const remainingMl = formatToTwoDecimals(input.remainingMl ?? +bottleSizeMl * (input.bottleCount ?? 1))

  const newStockBottle: NewStockBottle = {
    variantId: input.variantId,
    supplierId: input.supplierId,
    purchaseId: input.purchaseId ?? null,
    bottleCount: input.bottleCount ?? 1,
    bottleSizeMl,
    remainingMl,
    expiryDate: input.expiryDate ?? null,
    receivedDate: input.receivedDate ?? null,
    status: input.status ?? 'available'
  }

  const [bottleRow] = await db.insert(stockBottles).values(newStockBottle).returning({ id: stockBottles.id })

  return bottleRow.id
}

export const setBottleStatus = async (bottleId: UUID, status: UseBottleResult['status']) => {
  if (!stockStatusEnum.enumValues.includes(status)) {
    throw new Error('Invalid bottle status')
  }
  // const db = createDbClient()

  await db.update(stockBottles).set({ status }).where(eq(stockBottles.id, bottleId))
  return true
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                COMPLEX LOGIC                               */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const createPurchaseWithBottles = async (input: NewPurchaseWithBottles) => {
  if (!input.supplierId) throw new Error('supplierId required')
  const purchaseDate = input.purchaseDate ?? dateToString(new Date())

  // const db = createDbClient()

  return db.transaction(async (tx) => {
    const newPurchase: NewPurchase = {
      supplierId: input.supplierId,
      invoiceNumber: ensureString(input.invoiceNumber),
      purchaseDate,
      receivedDate: input.receivedDate ?? null,
      totalCost: formatToTwoDecimals(input.totalCost) ?? null,
      currency: ensureString(input.currency) ?? 'BDT',
      notes: ensureString(input.notes)
    }

    const [purchaseRow] = await tx.insert(purchases).values(newPurchase).returning({ id: purchases.id })

    const bottleIds: UUID[] = []
    for (const b of input.bottles || []) {
      if (!b.variantId) throw new Error('bottle.variantId required')
      if (!b.supplierId) throw new Error('bottle.supplierId required')

      const bottleSizeMl = formatToTwoDecimals(b.bottleSizeMl)
      if (!bottleSizeMl) throw new Error('bottleSizeMl required')

      const remainingMl = formatToTwoDecimals(b.remainingMl ?? +bottleSizeMl * (b.bottleCount ?? 1))

      const newStockBottle: NewStockBottle = {
        variantId: b.variantId,
        supplierId: b.supplierId,
        purchaseId: purchaseRow.id,
        bottleCount: b.bottleCount ?? 1,
        bottleSizeMl,
        remainingMl,
        expiryDate: b.expiryDate ? b.expiryDate : null,
        receivedDate: input.receivedDate ?? null,
        status: b.status ?? 'available'
      }

      const [bottleRow] = await tx.insert(stockBottles).values(newStockBottle).returning({ id: stockBottles.id })

      bottleIds.push(bottleRow.id)
    }

    return { purchaseId: purchaseRow.id, bottleIds }
  })
}

export const useBottle = async (
  bottleId: UUID,
  usedMlInput: number | string,
  usedBy?: string,
  notes?: string
): Promise<UseBottleResult> => {
  const usedMl = toNumber(usedMlInput)
  if (!usedMl || usedMl <= 0) throw new Error('usedMl must be a positive number')

  // 1. **Atomic Update** - Combines SELECT, Check, and UPDATE into one step
  // We calculate the new remaining and status directly in the SQL update statement.
  const [updateResult] = await db
    .update(stockBottles)
    .set({
      // Calculate new remaining Ml: remainingMl = remainingMl - usedMl
      remainingMl: sql`CAST(${stockBottles.remainingMl} - ${formatToTwoDecimals(usedMl)} AS NUMERIC(10, 2))`,
      // Calculate new status using a Postgres CASE expression
      status: sql`CASE
                WHEN ${stockBottles.remainingMl} - ${formatToTwoDecimals(usedMl)} <= 0 THEN 'depleted'::"stock_status"
                ELSE 'in_use'::"stock_status"
            END`
    })
    .where(
      and(
        eq(stockBottles.id, bottleId),
        // CRITICAL: Ensure we only update if there is enough left
        gte(stockBottles.remainingMl, usedMl.toFixed(0))
      )
    )
    // CRITICAL: Return the new state of the row
    .returning({
      remainingMl: stockBottles.remainingMl,
      status: stockBottles.status
    })

  // 2. **Check for Success/Insufficiency**
  if (!updateResult) {
    // If the update affected 0 rows, it means either:
    // a) The bottle ID was not found, OR
    // b) The remaining amount check in the WHERE clause failed (usedMl > remainingMl).
    // To provide a useful error, we must perform a quick check.

    const [bottleCheck] = await db
      .select({ remainingMl: stockBottles.remainingMl })
      .from(stockBottles)
      .where(eq(stockBottles.id, bottleId))

    if (!bottleCheck) {
      throw new Error('stock bottle not found')
    }

    // If bottle exists but update failed, it's an "insufficient stock" error.
    throw new Error(`Attempting to use more than remaining: ${bottleCheck.remainingMl}`)
  }

  // 3. **Insert Usage Log** - This is the second step
  const newUsageLog: NewUsageLog = {
    bottleId,
    usedMl: formatToTwoDecimals(usedMl),
    usedBy: ensureString(usedBy),
    notes: ensureString(notes)
  }

  const [logRow] = await db.insert(usageLogs).values(newUsageLog).returning({ id: usageLogs.id })

  // 4. **Return Result**
  // Note: The `remainingMl` returned here is the value *before* the current usage log insert.
  // We must use the value calculated by the SQL update (which is returned by `updateResult`).
  const newRemaining = Number(updateResult.remainingMl) - usedMl // Re-calculate or use the value returned from the DB if possible

  return {
    bottleId,
    usedMl,
    remainingMl: newRemaining, // We use the application calculated value for simplicity
    status: updateResult.status,
    usageLogId: logRow.id
  }
}
