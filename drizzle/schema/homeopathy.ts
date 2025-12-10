import { cuid2 } from 'drizzle-cuid2/postgres'
import { relations } from 'drizzle-orm'
import * as p from 'drizzle-orm/pg-core'
import { rowIdentity, rowTimeStamps } from './etc'

/* -------------------------------------------------------------------------- */
/*                                    ENUMS                                   */
/* -------------------------------------------------------------------------- */
export const stockStatusEnum = p.pgEnum('stock_status', [
  'available',
  'in_use', // partially used
  'depleted',
  'expired',
  'quarantined',
  'damaged'
])

export const variantCategoryEnum = p.pgEnum('medicine_variant_category_status', ['mother', 'dilution', 'biochemic'])

export const supplierTypeEnum = p.pgEnum('supplier_type', ['manufacturer', 'distributor', 'retailer'])

/* -------------------------------------------------------------------------- */
/*                                  MEDICINES                                 */
/* -------------------------------------------------------------------------- */
export const medicines = p.pgTable(
  'medicines',
  {
    ...rowIdentity,
    name: p.varchar('name', { length: 50 }).notNull().unique(),
    description: p.varchar('description', { length: 512 }),
    isActive: p.boolean('is_active').notNull().default(true),
    ...rowTimeStamps
  },
  (table) => [p.index('sheba_inventory_medicine_name_trgm_idx').using('gist', table.name.op('gist_trgm_ops'))]
)

export const medicinesRelations = relations(medicines, ({ many }) => ({
  variants: many(medicineVariants)
}))

/* -------------------------------------------------------------------------- */
/*                               POWER VARIANTS                               */
/* -------------------------------------------------------------------------- */
export const medicineVariants = p.pgTable(
  'medicine_variants',
  {
    ...rowIdentity,
    medicineId: cuid2('medicine_id')
      .notNull()
      .references(() => medicines.id, { onDelete: 'cascade' }),
    potency: p
      .varchar('potency', {
        length: 20
      })
      .notNull(),
    category: variantCategoryEnum('category').notNull().default('dilution'),
    lowStockThresholdMl: p.numeric('low_stock_threshold_ml', { precision: 10, scale: 2 }).default('100'),
    ...rowTimeStamps
  },
  (table) => [
    p.index('sheba_inventory_medicine_variants_potency_trgm_idx').using('gist', table.potency.op('gist_trgm_ops'))
  ]
)

export const medicineVariantsRelations = relations(medicineVariants, ({ one, many }) => ({
  medicine: one(medicines, {
    fields: [medicineVariants.medicineId],
    references: [medicines.id]
  }),
  bottles: many(stockBottles)
}))

/* -------------------------------------------------------------------------- */
/*                                  SUPPLIERS                                 */
/* -------------------------------------------------------------------------- */
export const suppliers = p.pgTable('suppliers', {
  ...rowIdentity,
  name: p.varchar('name', { length: 150 }).notNull(),
  supplierCode: p.varchar('supplier_code', { length: 24 }),
  type: supplierTypeEnum('type').notNull().default('distributor'),
  country: p.varchar('country', { length: 100 }).notNull(),
  address: p.varchar('address', { length: 320 }),
  email: p.varchar('email', { length: 254 }),
  contact: p
    .varchar('contact', {
      length: 120
    })
    .notNull(),
  ...rowTimeStamps
})
//  TODO: Add index of fuzzy search using pg_trgm; on name and country combined

export const suppliersRelations = relations(suppliers, ({ many }) => ({
  purchases: many(purchases),
  batches: many(stockBottles)
}))

/* -------------------------------------------------------------------------- */
/*                                  PURCHASES                                  */
/* -------------------------------------------------------------------------- */
export const purchases = p.pgTable('purchases', {
  ...rowIdentity,
  supplierId: cuid2('supplier_id')
    .notNull()
    .references(() => suppliers.id, { onDelete: 'restrict' }),
  invoiceNumber: p.varchar('invoice_number', { length: 80 }),
  purchaseDate: p.date('purchase_date').notNull(),
  receivedDate: p.date('received_date'),
  totalCost: p.numeric('total_cost', { precision: 12, scale: 2 }),
  currency: p.varchar('currency', { length: 8 }).default('BDT'),
  notes: p.varchar('notes', { length: 1024 }),
  ...rowTimeStamps
})

export const purchasesRelations = relations(purchases, ({ one, many }) => ({
  supplier: one(suppliers, {
    fields: [purchases.supplierId],
    references: [suppliers.id]
  }),
  batches: many(stockBottles)
}))

/* -------------------------------------------------------------------------- */
/*                                STOCK BOTTLES                               */
/* -------------------------------------------------------------------------- */
export const stockBottles = p.pgTable('stock_bottles', {
  ...rowIdentity,
  variantId: cuid2('variant_id')
    .notNull()
    .references(() => medicineVariants.id, { onDelete: 'cascade' }),
  supplierId: cuid2('manufacturer_id')
    .notNull()
    .references(() => suppliers.id, { onDelete: 'restrict' }),
  purchaseId: cuid2('purchase_id').references(() => purchases.id, {
    onDelete: 'set null'
  }),

  // NOTE: Future Update: batchNumber
  // Core tracking now
  bottleCount: p.integer('bottle_count').notNull().default(1),
  bottleSizeMl: p.numeric('bottle_size_ml', { precision: 8, scale: 2 }).notNull(),

  remainingMl: p.numeric('remaining_ml', { precision: 12, scale: 2 }).notNull(),

  expiryDate: p.date('expiry_date'),
  receivedDate: p.date('received_date'),
  status: stockStatusEnum('status').notNull().default('available'),

  ...rowTimeStamps
})

export const stockBottlesRelations = relations(stockBottles, ({ one, many }) => ({
  variant: one(medicineVariants, {
    fields: [stockBottles.variantId],
    references: [medicineVariants.id]
  }),
  purchase: one(purchases, {
    fields: [stockBottles.purchaseId],
    references: [purchases.id]
  }),
  supplier: one(suppliers, {
    fields: [stockBottles.supplierId],
    references: [suppliers.id]
  }),

  usageLogs: many(usageLogs)
}))

/* -------------------------------------------------------------------------- */
/*                                  USAGE LOGS                                 */
/* -------------------------------------------------------------------------- */
export const usageLogs = p.pgTable('usage_logs', {
  ...rowIdentity,
  bottleId: cuid2('batch_id')
    .notNull()
    .references(() => stockBottles.id, { onDelete: 'cascade' }),
  usedMl: p.numeric('used_ml', { precision: 10, scale: 2 }).notNull(),
  usedBy: p.varchar('used_by', { length: 100 }),
  usedAt: p.timestamp('used_at').notNull().defaultNow(),
  notes: p.varchar('notes', { length: 512 }),
  ...rowTimeStamps
})

export const usageLogsRelations = relations(usageLogs, ({ one }) => ({
  bottle: one(stockBottles, {
    fields: [usageLogs.bottleId],
    references: [stockBottles.id]
  })
}))
