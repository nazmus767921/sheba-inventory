export const inventoryFilters = ['all', 'low-stock', 'expired', 'most-used'] as const
export type InventoryFilterQueryStr = (typeof inventoryFilters)[number]

