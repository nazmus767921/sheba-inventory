import type {
  medicines,
  medicineVariants,
  purchases,
  stockBottles,
  stockStatusEnum,
  suppliers,
  usageLogs
} from '~/drizzle/schema'

export type UUID = string

// Drizzle Table inferred types
export type Medicine = typeof medicines.$inferSelect
export type NewMedicine = typeof medicines.$inferInsert
export type MedicineVariant = typeof medicineVariants.$inferSelect
export type NewMedicineVariant = typeof medicineVariants.$inferInsert
export type StockBottle = typeof stockBottles.$inferSelect
export type NewStockBottle = typeof stockBottles.$inferInsert
export type Supplier = typeof suppliers.$inferSelect
export type NewSupplier = typeof suppliers.$inferInsert
export type Purchase = typeof purchases.$inferSelect
export type NewPurchase = typeof purchases.$inferInsert
export type UsageLog = typeof usageLogs.$inferSelect
export type NewUsageLog = typeof usageLogs.$inferInsert

export type stockStatus = (typeof stockStatusEnum.enumValues)[number]

export interface MedicineVariantSearchFilters {
  name?: string | null
  potency?: string | null
  supplierId?: string | null
  lowStock?: boolean | null
}

export type OptionalMedicineIdVariant = Omit<NewMedicineVariant, 'medicineId'> & {
  medicineId?: string
}

export type NewMedicineWithVariants = NewMedicine & {
  variants: NewMedicineVariant[]
}

export type NewPurchaseWithBottles = NewPurchase & {
  bottles: NewStockBottle[]
}

export type UseBottleResult = {
  bottleId: UUID
  usedMl: number
  remainingMl: number
  status: stockStatus
  usageLogId: UUID
}

export type VariantsWithSuppliers = {
  id: string // power_variant.id
  name: string // "Arnica Montana 30C"
  potency: string
  description: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string | null
  medicineId: string
  lowStock: boolean // true if remainingMl < lowStockAt

  /** NEW – one entry per supplier that has bottles of this variant */
  stockBySupplier: Array<{
    bottleId: UUID
    supplierId: string
    supplierName: string
    supplierCode: string | null
    supplierCountry: string
    totalBottles: number
    totalVolumeMl: number
    remainingMl: number | null
    expiry: string | null // distinct expiry date (ISO string)
  }>
}

export type GetMedicinesRow = {
  variantId: string
  medicineId: string
  medicineName: string
  potency: string
  description: string | null
  isActive: boolean
  createdAt: Date
  updatedAt: Date | null

  supplierId: string | null
  supplierName: string | null
  supplierCountry: string | null

  totalBottles: number
  totalVolumeMl: number
  remainingMl: number
  lowStockAt: number
  expiryDates: unknown
}

export type CreateMedicineWithVariantsParams = NewMedicine & {
  variants: OptionalMedicineIdVariant[]
}
