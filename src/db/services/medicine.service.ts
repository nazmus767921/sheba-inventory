'use server'

import { and, asc, count, eq, inArray, type SQL, sql } from 'drizzle-orm'
import db from '@/db'
import {
  createResponse,
  ensureString,
  formatToTwoDecimals,
  validateNonEmptyString,
  withPaginationQuery
} from '@/lib/utils'
import type {
  CreateMedicineWithVariantsParams,
  MedicineVariantSearchFilters,
  NewMedicineVariant,
  UUID,
  VariantsWithSuppliers
} from '@/types/backend'
import { medicines, medicineVariants, stockBottles, suppliers } from '~/drizzle/schema'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                    TYPES                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export type GetVariantsWithSupplierStockResult = {
  rows: VariantsWithSuppliers[]
  total: number
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                 BASIC CRUD                                 */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const addVariant = async (medicineId: UUID, input: NewMedicineVariant) => {
  validateNonEmptyString(input.potency, 'variant.potency')
  if (!medicineId) throw new Error('medicineId required')

  // const db = createDbClient()

  const newMedicineVariant: NewMedicineVariant = {
    medicineId,
    potency: input.potency.trim(),
    lowStockThresholdMl: formatToTwoDecimals(input.lowStockThresholdMl ?? 100)
  }

  const [variantRow] = await db
    .insert(medicineVariants)
    .values(newMedicineVariant)
    .returning({ id: medicineVariants.id })

  return variantRow.id
}

export const deleteVariant = async (variantId: string) => {
  await db.delete(medicineVariants).where(eq(medicineVariants.id, variantId))
}

export const getExpiryAlerts = async (days = 30) => {
  const threshold = new Date(Date.now() + days * 24 * 60 * 60 * 1000)

  // const db = createDbClient()

  const rows = await db
    .select({
      id: stockBottles.id,
      variantId: stockBottles.variantId,
      supplierId: stockBottles.supplierId,
      expiryDate: stockBottles.expiryDate,
      remainingMl: stockBottles.remainingMl,
      status: stockBottles.status
    })
    .from(stockBottles)
    .where(
      sql`${stockBottles.expiryDate} IS NOT NULL AND ${stockBottles.expiryDate} <= ${threshold}` as unknown as SQL<boolean>
    )
    .orderBy(stockBottles.expiryDate)

  return rows.map((r) => ({
    id: r.id,
    variantId: r.variantId,
    supplierId: r.supplierId,
    expiryDate: r.expiryDate ?? null,
    remainingMl: Number(r.remainingMl ?? 0),
    status: r.status
  }))
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                             TRANSACTIONAL LOGIC                            */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */

export const createMedicineWithVariants = async (input: CreateMedicineWithVariantsParams) => {
  // 1. Validation
  validateNonEmptyString(input.name, 'medicine.name')

  // Define medicineId outside the try block for scope access
  let medicineId: UUID | undefined
  const variantIds: UUID[] = []

  try {
    // --- STEP 1: Insert Medicine Record (Atomic Mutation 1) ---
    const [medicineRow] = await db
      .insert(medicines)
      .values({
        name: input.name.trim(),
        description: ensureString(input.description),
        isActive: input.isActive ?? true
      })
      .returning({ id: medicines.id, name: medicines.name })

    medicineId = medicineRow.id // Store ID for potential rollback

    // --- STEP 2: Insert Variant Records (Atomic Mutation 2 - Parallel) ---
    if (input.variants?.length) {
      const variantCreationPromises = input.variants.map((v) => {
        validateNonEmptyString(v.potency, 'variant.potency')

        const newMedicineVariant: NewMedicineVariant = {
          medicineId: medicineRow.id,
          potency: v.potency.trim(),
          // Use formatToTwoDecimals for the threshold
          lowStockThresholdMl: formatToTwoDecimals(v.lowStockThresholdMl ?? '100')
        }

        return db.insert(medicineVariants).values(newMedicineVariant).returning({ id: medicineVariants.id })
      })

      // Execute all variant insertions concurrently
      const variantResults = await Promise.all(variantCreationPromises)

      // Collect the returned IDs
      variantResults.forEach(([variantRow]) => {
        variantIds.push(variantRow.id)
      })
    }

    // --- SUCCESS: Return Results ---
    return {
      medicineId: medicineRow.id,
      name: medicineRow.name,
      variantIds
    }
  } catch (error) {
    // --- FAILURE: Manual Rollback (Compensation) ---
    if (medicineId) {
      console.warn(`Variant insertion failed. Attempting rollback for medicine ID: ${medicineId}`)
      try {
        // Delete the partially created medicine record
        await db.delete(medicines).where(eq(medicines.id, medicineId))
        console.info(`Successfully rolled back medicine ID: ${medicineId}`)
      } catch (rollbackError) {
        console.error('Failed to execute rollback:', rollbackError)
        // Log the rollback failure, but the primary error (insertion failure) should still be thrown.
      }
    }

    // Re-throw the original error to be handled by the caller
    throw error
  }
}

export const getLowStockVariantsBySupplier = async () => {
  const rows = await db
    .select({
      variantId: medicineVariants.id,
      potency: medicineVariants.potency,
      medicineName: medicines.name,
      combinedName: sql`${medicines.name} || ' ' || ${medicineVariants.potency}`.as('combinedName'),

      supplierId: suppliers.id,
      supplierName: suppliers.name,
      manufacturerCode: suppliers.supplierCode,

      remainingMl: sql`COALESCE(SUM(${stockBottles.remainingMl}),0)`.as('remainingMl'),

      threshold: medicineVariants.lowStockThresholdMl
    })
    .from(medicineVariants)

    .innerJoin(medicines, eq(medicines.id, medicineVariants.medicineId))

    .leftJoin(stockBottles, eq(stockBottles.variantId, medicineVariants.id))
    .leftJoin(suppliers, eq(suppliers.id, stockBottles.supplierId))

    .groupBy(
      medicineVariants.id,
      medicineVariants.potency,
      medicineVariants.lowStockThresholdMl,
      medicines.name,
      suppliers.id,
      suppliers.name,
      suppliers.supplierCode
    )

    .having(
      sql`COALESCE(SUM(${stockBottles.remainingMl}),0) <= ${medicineVariants.lowStockThresholdMl}` as unknown as SQL<boolean>
    )

  return rows.map((r) => ({
    variantId: r.variantId,
    name: r.combinedName,

    potency: r.potency,

    supplierId: r.supplierId,
    supplierName: r.supplierName,
    manufacturerCode: r.manufacturerCode,

    remainingMl: Number(r.remainingMl ?? 0),
    threshold: Number(r.threshold ?? 0)
  }))
}

export const getLowStockVariants = async () => {
  const rows = await db
    .select({
      variantId: medicineVariants.id,
      potency: medicineVariants.potency,
      medicineName: medicines.name,
      combinedName: sql`${medicines.name} || ' ' || ${medicineVariants.potency}`.as('combinedName'),

      remainingMl: sql`COALESCE(SUM(${stockBottles.remainingMl}),0)`.as('remainingMl'),
      threshold: medicineVariants.lowStockThresholdMl
    })
    .from(medicineVariants)

    // NEW JOIN
    .innerJoin(medicines, eq(medicines.id, medicineVariants.medicineId))

    .leftJoin(stockBottles, eq(stockBottles.variantId, medicineVariants.id))

    .groupBy(
      medicineVariants.id,
      medicineVariants.potency,
      medicineVariants.lowStockThresholdMl,
      medicines.name // REQUIRED
    )

    .having(
      sql`COALESCE(SUM(${stockBottles.remainingMl}),0) <= ${medicineVariants.lowStockThresholdMl}` as unknown as SQL<boolean>
    )

  return rows.map((r) => ({
    variantId: r.variantId,
    name: r.combinedName, // final output
    potency: r.potency,
    remainingMl: Number(r.remainingMl ?? 0),
    threshold: Number(r.threshold ?? 0)
  }))
}

export const getMedicineSummary = async (medicineId: UUID) => {
  // const db = createDbClient()

  const rows = await db
    .select({
      variantId: medicineVariants.id,
      potency: medicineVariants.potency,
      totalBottles: sql`COALESCE(SUM(${stockBottles.bottleCount}),0)`.as('totalBottles'),
      totalVolumeMl: sql`COALESCE(SUM(${stockBottles.bottleSizeMl} * ${stockBottles.bottleCount}),0)`.as(
        'totalVolumeMl'
      ),
      remainingMl: sql`COALESCE(SUM(${stockBottles.remainingMl}),0)`.as('remainingMl'),
      lowStockThresholdMl: medicineVariants.lowStockThresholdMl,
      earliestExpiry: sql<string>`MIN(${stockBottles.expiryDate})`.as('earliestExpiry')
    })
    .from(medicineVariants)
    .leftJoin(stockBottles, eq(stockBottles.variantId, medicineVariants.id))
    .where(eq(medicineVariants.medicineId, medicineId))
    .groupBy(medicineVariants.id, medicineVariants.potency, medicineVariants.lowStockThresholdMl)

  const result = rows.map((r) => {
    const remaining = Number(r.remainingMl ?? 0)
    const lowThreshold = Number(r.lowStockThresholdMl ?? 0)
    return {
      variantId: r.variantId,
      potency: r.potency,
      totalBottles: Number(r.totalBottles ?? 0),
      totalVolumeMl: Number(r.totalVolumeMl ?? 0),
      remainingMl: remaining,
      lowStock: remaining <= lowThreshold,
      earliestExpiry: r.earliestExpiry ? new Date(r.earliestExpiry).toISOString() : null
    }
  })

  return createResponse.success(result)
}

export const getVariantsWithSupplierStock = async (filters?: {
  variantId?: string
  variantIds?: string[]
  medicineId?: string
  page?: number
  limit?: number
}): Promise<GetVariantsWithSupplierStockResult> => {
  const page = filters?.page ?? null
  const limit = filters?.limit ?? null

  // -----------------------------------------------------
  // 1) WHERE for variants
  // -----------------------------------------------------
  const whereVariant: SQL[] = []

  if (filters?.variantId) whereVariant.push(eq(medicineVariants.id, filters.variantId))
  if (filters?.variantIds?.length) whereVariant.push(inArray(medicineVariants.id, filters.variantIds))
  if (filters?.medicineId) whereVariant.push(eq(medicineVariants.medicineId, filters.medicineId))

  const combinedWhere = whereVariant.length ? and(...whereVariant) : undefined

  // -----------------------------------------------------
  // 2) Fetch variants (paginated)
  // -----------------------------------------------------
  const baseVariantsQuery = db
    .select({
      id: medicineVariants.id,
      potency: medicineVariants.potency,
      thresholdMl: medicineVariants.lowStockThresholdMl,
      medicineId: medicineVariants.medicineId,
      medicineName: medicines.name,
      description: medicines.description,
      isActive: medicines.isActive,
      createdAt: medicineVariants.createdAt,
      updatedAt: medicineVariants.updatedAt
    })
    .from(medicineVariants)
    .innerJoin(medicines, eq(medicineVariants.medicineId, medicines.id))
    .where(combinedWhere)
    .orderBy(asc(medicines.name), asc(medicineVariants.potency))
    .$dynamic()

  const variants = page && limit ? await withPaginationQuery(baseVariantsQuery, page, limit) : await baseVariantsQuery

  const [{ total }] = await db.select({ total: count() }).from(medicineVariants).where(combinedWhere)

  if (variants.length === 0) return { rows: [], total: 0 }

  const variantIds = variants.map((v) => v.id)

  // -----------------------------------------------------
  // 3) SQL: Supplier-level aggregated stock
  // -----------------------------------------------------
  const supplierAgg = await db
    .select({
      variantId: stockBottles.variantId,
      supplierId: stockBottles.supplierId,
      supplierName: suppliers.name,
      supplierCode: suppliers.supplierCode,
      supplierCountry: suppliers.country,

      totalBottles: sql`SUM(${stockBottles.bottleCount})`.mapWith(Number),
      totalVolumeMl: sql`SUM(${stockBottles.bottleSizeMl} * ${stockBottles.bottleCount})`.mapWith(Number),
      remainingMl: sql`SUM(${stockBottles.remainingMl})`.mapWith(Number),
      expiry: sql`MAX(${stockBottles.expiryDate})`,
      bottleId: sql`MAX(${stockBottles.id})`
    })
    .from(stockBottles)
    .innerJoin(suppliers, eq(stockBottles.supplierId, suppliers.id))
    .where(inArray(stockBottles.variantId, variantIds))
    .groupBy(stockBottles.variantId, stockBottles.supplierId, suppliers.name, suppliers.supplierCode, suppliers.country)

  // -----------------------------------------------------
  // 4) SQL: Variant-level aggregated remainingMl (total stock)
  // -----------------------------------------------------
  const variantTotals = await db
    .select({
      variantId: stockBottles.variantId,
      totalRemainingMl: sql`SUM(${stockBottles.remainingMl})`.mapWith(Number)
    })
    .from(stockBottles)
    .where(inArray(stockBottles.variantId, variantIds))
    .groupBy(stockBottles.variantId)

  const totalRemainingMap = new Map(variantTotals.map((v) => [v.variantId, v.totalRemainingMl]))

  // -----------------------------------------------------
  // 5) Group supplier aggregated rows per variant
  // -----------------------------------------------------
  const supplierMap = new Map<string, VariantsWithSuppliers['stockBySupplier']>()

  for (const row of supplierAgg) {
    const list = supplierMap.get(row.variantId) ?? []
    // biome-ignore lint/suspicious/noExplicitAny: <Intentional>
    list.push(row as any)
    supplierMap.set(row.variantId, list)
  }

  // -----------------------------------------------------
  // 6) Build final output
  // -----------------------------------------------------
  const resultedVariants = variants.map((v) => {
    const supplierList = supplierMap.get(v.id) ?? []
    const totalRemaining = totalRemainingMap.get(v.id) ?? 0

    return {
      id: v.id,
      name: `${v.medicineName} ${v.potency}`,
      potency: v.potency,
      description: v.description,
      isActive: v.isActive,
      createdAt: v.createdAt,
      updatedAt: v.updatedAt,
      medicineId: v.medicineId,

      totalRemainingMl: totalRemaining,
      lowStock: totalRemaining < Number(v.thresholdMl ?? 0),

      stockBySupplier: supplierList // supplier-level, no lowStock tag here
    }
  })

  return {
    // HACK: remove in production
    rows: resultedVariants as unknown as VariantsWithSuppliers[],
    total
  }
}

export const searchVariants = async (
  filters: MedicineVariantSearchFilters
): Promise<{ ids: string[]; total: number }> => {
  // const db = createDbClient()
  const where: SQL[] = []

  const q = filters?.name?.trim()
  if (q) {
    const likePattern = `%${q}%`
    where.push(sql`(
      similarity(${medicines.name}, ${q}) > 0.25 OR
      ${medicineVariants.potency} ILIKE ${likePattern} OR
      similarity(${medicines.name} || ' ' || ${medicineVariants.potency}, ${q}) > 0.25
    )`)
  }

  const potencyQ = filters.potency?.trim()
  if (potencyQ) {
    const likePattern = `%${potencyQ}%`
    const isNumeric = /^[0-9]+$/.test(potencyQ)
    if (isNumeric) {
      where.push(sql`(
        regexp_replace(lower(${medicineVariants.potency}), '[^0-9]', '', 'g') = ${potencyQ}
        OR ${medicineVariants.potency} ILIKE ${likePattern}
      )`)
    } else {
      where.push(sql`${medicineVariants.potency} ILIKE ${likePattern}`)
    }
  }

  if (filters.supplierId?.trim()) {
    where.push(eq(stockBottles.supplierId, filters.supplierId.trim()))
  }

  const finalWhere = where.length ? and(...where) : undefined

  // ---------- A) Get total (variant-level) ----------
  const totalRows = await db
    .select({ variantId: medicineVariants.id })
    .from(medicineVariants)
    .innerJoin(medicines, eq(medicineVariants.medicineId, medicines.id))
    .leftJoin(stockBottles, eq(stockBottles.variantId, medicineVariants.id))
    .leftJoin(suppliers, eq(suppliers.id, stockBottles.supplierId))
    .where(finalWhere)
    .groupBy(medicineVariants.id)

  const total = totalRows.length

  // ---------- B) Get ranked variantIds ----------
  const base = db
    .select({
      variantId: medicineVariants.id,
      sim: sql<number>`MAX(GREATEST(
        similarity(${medicines.name}, ${q ?? ''}),
        similarity(${medicines.name} || ' ' || ${medicineVariants.potency}, ${q ?? ''})
      ))`,
      remainingMl: sql<number>`COALESCE(SUM(${stockBottles.remainingMl}),0)`,
      supplierId: suppliers.id
    })
    .from(medicineVariants)
    .innerJoin(medicines, eq(medicineVariants.medicineId, medicines.id))
    .leftJoin(stockBottles, eq(stockBottles.variantId, medicineVariants.id))
    .leftJoin(suppliers, eq(suppliers.id, stockBottles.supplierId))

  const rows = await base
    .where(finalWhere)
    .groupBy(
      medicineVariants.id,
      medicineVariants.potency,
      medicineVariants.lowStockThresholdMl,
      medicines.name,
      suppliers.id
    )
    .orderBy(
      q
        ? sql`MAX(GREATEST(
            similarity(${medicines.name}, ${q}),
            similarity(${medicines.name} || ' ' || ${medicineVariants.potency}, ${q})
          )) DESC`
        : medicineVariants.id
    )
    .limit(100)

  const ids = [...new Set(rows.map((r) => r.variantId))]

  return { ids, total }
}
