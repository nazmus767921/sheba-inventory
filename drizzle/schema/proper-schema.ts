// import { cuid2 } from "drizzle-cuid2/postgres";
// import { relations } from "drizzle-orm";
// import * as p from "drizzle-orm/pg-core";
// import { rowIdentity, rowTimeStamps } from "./etc";

// /* -------------------------------------------------------------------------- */
// /*                                   ENUMS                                    */
// /* -------------------------------------------------------------------------- */
// export const stockStatusEnum = p.pgEnum("stock_status", [
// 	"available",
// 	"in_use", // partially used
// 	"depleted",
// 	"expired",
// 	"quarantined",
// 	"damaged",
// ]);

// export const supplierTypeEnum = p.pgEnum("supplier_type", [
// 	"manufacturer",
// 	"distributor",
// 	"retailer",
// ]);

// export const potencyScaleEnum = p.pgEnum("potency_scale", [
// 	"X",
// 	"C",
// 	"M",
// 	"LM",
// ]);

// /* -------------------------------------------------------------------------- */
// /*                                  MEDICINES                                 */
// /* -------------------------------------------------------------------------- */
// export const medicines = p.pgTable(
// 	"medicines",
// 	{
// 		...rowIdentity,
// 		// name: the common name/label seen in the clinic. Not unique — multiple brands can share names.
// 		name: p.varchar("name", { length: 100 }).notNull(),
// 		// canonical_name: normalized name for searching / grouping. Add an index for trigram fuzzy search.
// 		canonicalName: p.varchar("canonical_name", { length: 100 }),
// 		scientificName: p.varchar("scientific_name", { length: 150 }),
// 		description: p.varchar("description", { length: 1024 }),
// 		isActive: p.boolean("is_active").notNull().default(true),
// 		// business metadata
// 		therapeuticUse: p.varchar("therapeutic_use", { length: 256 }),
// 		...rowTimeStamps,
// 	},
// 	(table) => [
// 		p
// 			.index("medicines_name_trgm_idx")
// 			.using("gist", table.name.op("gist_trgm_ops")),
// 		p
// 			.index("medicines_canonical_name_trgm_idx")
// 			.using("gist", table.canonicalName.op("gist_trgm_ops")),
// 	],
// );

// export const medicinesRelations = relations(medicines, ({ many }) => ({
// 	variants: many(medicineVariants),
// }));

// /* -------------------------------------------------------------------------- */
// /*                               MEDICINE VARIANTS                             */
// /* -------------------------------------------------------------------------- */
// export const medicineVariants = p.pgTable("medicine_variants", {
// 	...rowIdentity,
// 	medicineId: cuid2("medicine_id")
// 		.notNull()
// 		.references(() => medicines.id, { onDelete: "cascade" }),
// 	// raw string for display (e.g. "30C", "200C", "6X")
// 	potencyRaw: p.varchar("potency_raw", { length: 20 }).notNull(),
// 	// normalized potency split for ordering and analytics
// 	potencyNumber: p.integer("potency_number").notNull(),
// 	potencyScale: potencyScaleEnum("potency_scale").notNull(),
// 	// optional ordering rank to make custom ordering easier (higher -> stronger)
// 	potencyRank: p.integer("potency_rank").notNull().default(0),

// 	// per-variant default low stock threshold (in ml). Application-level fallback exists.
// 	lowStockThresholdMl: p
// 		.numeric("low_stock_threshold_ml", { precision: 10, scale: 2 })
// 		.default("100"),

// 	// default bottle size offered for this variant (helpful for computing bottles)
// 	defaultBottleSizeMl: p
// 		.numeric("default_bottle_size_ml", { precision: 8, scale: 2 })
// 		.notNull()
// 		.default("30"),

// 	// manufacturer-agnostic SKU code if you want to create clinic-specific SKUs
// 	sku: p.varchar("sku", { length: 60 }),

// 	notes: p.varchar("notes", { length: 512 }),
// 	...rowTimeStamps,
// });

// export const medicineVariantsRelations = relations(
// 	medicineVariants,
// 	({ one, many }) => ({
// 		medicine: one(medicines, {
// 			fields: [medicineVariants.medicineId],
// 			references: [medicines.id],
// 		}),
// 		batches: many(stockBatches),
// 	}),
// );

// /* -------------------------------------------------------------------------- */
// /*                                  SUPPLIERS                                 */
// /* -------------------------------------------------------------------------- */
// export const suppliers = p.pgTable("suppliers", {
// 	...rowIdentity,
// 	name: p.varchar("name", { length: 150 }).notNull(),
// 	supplierCode: p.varchar("supplier_code", { length: 24 }),
// 	type: supplierTypeEnum("type").notNull().default("distributor"),
// 	country: p.varchar("country", { length: 100 }).notNull(),
// 	address: p.varchar("address", { length: 320 }),
// 	contact: p.varchar("contact", { length: 120 }).notNull(),
// 	email: p.varchar("email", { length: 254 }),
// 	website: p.varchar("website", { length: 256 }),
// 	notes: p.varchar("notes", { length: 512 }),
// 	...rowTimeStamps,
// });

// export const suppliersRelations = relations(suppliers, ({ many }) => ({
// 	purchases: many(purchases),
// 	batches: many(stockBatches),
// }));

// // add a trigram index for fuzzy search
// // (create this in migration SQL if drizzle-core doesn't support complex expression indexes)

// /* -------------------------------------------------------------------------- */
// /*                                  PURCHASES                                  */
// /* -------------------------------------------------------------------------- */
// export const purchases = p.pgTable("purchases", {
// 	...rowIdentity,
// 	supplierId: cuid2("supplier_id")
// 		.notNull()
// 		.references(() => suppliers.id, { onDelete: "restrict" }),
// 	invoiceNumber: p.varchar("invoice_number", { length: 80 }),
// 	purchaseDate: p.date("purchase_date").notNull(),
// 	receivedDate: p.date("received_date"),
// 	totalCost: p.numeric("total_cost", { precision: 12, scale: 2 }),
// 	currency: p.varchar("currency", { length: 8 }).default("BDT"),
// 	notes: p.varchar("notes", { length: 1024 }),
// 	...rowTimeStamps,
// });

// export const purchasesRelations = relations(purchases, ({ one, many }) => ({
// 	supplier: one(suppliers, {
// 		fields: [purchases.supplierId],
// 		references: [suppliers.id],
// 	}),
// 	batches: many(stockBatches),
// }));

// /* -------------------------------------------------------------------------- */
// /*                                 STOCK BATCHES                               */
// /* -------------------------------------------------------------------------- */
// // One row per received batch (one delivery of N bottles of the same variant and lot).
// // "remainingMl" is the single source of truth for quantity. "remainingBottles" is derived
// // at read time by application (remainingMl / bottleSizeMl) to avoid dual-writes.
// export const stockBatches = p.pgTable("stock_batches", {
// 	...rowIdentity,
// 	variantId: cuid2("variant_id")
// 		.notNull()
// 		.references(() => medicineVariants.id, { onDelete: "cascade" }),
// 	purchaseId: cuid2("purchase_id").references(() => purchases.id, {
// 		onDelete: "set null",
// 	}),

// 	// batch / lot identity from supplier or internal generated one
// 	batchNumber: p.varchar("batch_number", { length: 120 }),
// 	// number of bottles received in this batch
// 	bottleCount: p.integer("bottle_count").notNull().default(1),
// 	bottleSizeMl: p
// 		.numeric("bottle_size_ml", { precision: 8, scale: 2 })
// 		.notNull(),

// 	// single source of truth quantity
// 	remainingMl: p.numeric("remaining_ml", { precision: 12, scale: 2 }).notNull(),

// 	// expiry & received
// 	expiryDate: p.date("expiry_date"),
// 	receivedDate: p.date("received_date"),

// 	// supplier / manufacturer for traceability
// 	supplierId: cuid2("supplier_id").references(() => suppliers.id, {
// 		onDelete: "set null",
// 	}),

// 	status: stockStatusEnum("status").notNull().default("available"),
// 	// optional cost for the batch
// 	costPerBottle: p.numeric("cost_per_bottle", { precision: 12, scale: 2 }),

// 	// human notes and QC flags
// 	qcPassed: p.boolean("qc_passed").default(true),
// 	notes: p.varchar("notes", { length: 1024 }),
// 	...rowTimeStamps,
// });

// export const stockBatchesRelations = relations(
// 	stockBatches,
// 	({ one, many }) => ({
// 		variant: one(medicineVariants, {
// 			fields: [stockBatches.variantId],
// 			references: [medicineVariants.id],
// 		}),
// 		purchase: one(purchases, {
// 			fields: [stockBatches.purchaseId],
// 			references: [purchases.id],
// 		}),
// 		supplier: one(suppliers, {
// 			fields: [stockBatches.supplierId],
// 			references: [suppliers.id],
// 		}),
// 		usageLogs: many(usageLogs),
// 		adjustments: many(stockAdjustments),
// 	}),
// );

// /* -------------------------------------------------------------------------- */
// /*                                  USAGE LOGS                                 */
// /* -------------------------------------------------------------------------- */
// export const usageLogs = p.pgTable("usage_logs", {
// 	...rowIdentity,
// 	batchId: cuid2("batch_id")
// 		.notNull()
// 		.references(() => stockBatches.id, { onDelete: "cascade" }),
// 	usedMl: p.numeric("used_ml", { precision: 10, scale: 2 }).notNull(),
// 	usedBy: p.varchar("used_by", { length: 100 }),
// 	usedAt: p.timestamp("used_at").notNull().defaultNow(),
// 	notes: p.varchar("notes", { length: 512 }),
// 	...rowTimeStamps,
// });

// export const usageLogsRelations = relations(usageLogs, ({ one }) => ({
// 	batch: one(stockBatches, {
// 		fields: [usageLogs.batchId],
// 		references: [stockBatches.id],
// 	}),
// }));

// /* -------------------------------------------------------------------------- */
// /*                               STOCK ADJUSTMENTS                              */
// /* -------------------------------------------------------------------------- */
// // For manual corrections (shrinkage, lost, audit fixes)
// export const stockAdjustments = p.pgTable("stock_adjustments", {
// 	...rowIdentity,
// 	batchId: cuid2("batch_id")
// 		.notNull()
// 		.references(() => stockBatches.id, { onDelete: "cascade" }),
// 	deltaMl: p.numeric("delta_ml", { precision: 12, scale: 2 }).notNull(), // positive or negative
// 	reason: p.varchar("reason", { length: 256 }),
// 	adjustedBy: p.varchar("adjusted_by", { length: 100 }),
// 	adjustedAt: p.timestamp("adjusted_at").notNull().defaultNow(),
// 	...rowTimeStamps,
// });

// export const stockAdjustmentsRelations = relations(
// 	stockAdjustments,
// 	({ one }) => ({
// 		batch: one(stockBatches, {
// 			fields: [stockAdjustments.batchId],
// 			references: [stockBatches.id],
// 		}),
// 	}),
// );

// /* -------------------------------------------------------------------------- */
// /*                                 MATERIALIZED/HELPERS                         */
// /* -------------------------------------------------------------------------- */
// // Notes: we intentionally keep remainingMl as the single writable quantity in stock_batches.
// // - When usage occurs, INSERT usage_logs and decrement remainingMl in a transaction.
// // - When a manual correction occurs, INSERT stock_adjustments and apply delta to remainingMl in a transaction.
// // - For UI, compute remainingBottles = floor(remainingMl / bottleSizeMl) in SELECTs or views.

// /* -------------------------------------------------------------------------- */
// /*                                   INDEXES                                   */
// /* -------------------------------------------------------------------------- */
// // Add any additional indexes in your migration scripts, e.g.:
// // - medicines(canonical_name) gist_trgm_ops
// // - suppliers(name) gist_trgm_ops
// // - stock_batches(expiry_date) for quick expiry queries
// // - medicine_variants (medicine_id, potencyRank)

// /* -------------------------------------------------------------------------- */
// /*                                 USAGE / TRANSACTIONS                        */
// /* -------------------------------------------------------------------------- */
// // Important: always perform stock changes inside transactions:
// // 1) Begin
// // 2) Lock the stock_batches row FOR UPDATE
// // 3) Validate remainingMl >= usedMl
// // 4) Insert usage_logs
// // 5) Update stock_batches.remainingMl = stock_batches.remainingMl - usedMl
// // 6) If remainingMl <= 0 set status = 'depleted'
// // 7) Commit

// // This schema is designed to be auditable and avoid dual-write quantity issues.
// // If you want, I can also provide:
// // - SQL migration snippets for Pg
// // - transactional helper functions in Drizzle for usage and adjustment flows
// // - example queries for computing stock summary per variant (remaining ml, remaining bottles, next-to-expire batch)
