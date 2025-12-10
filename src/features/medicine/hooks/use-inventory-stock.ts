import type { StockStatus } from '@/features/medicine/constants/stock'
import { getPercentageStockStatus } from '@/features/medicine/helpers/get-stock-threshold'
import type { VariantsWithSuppliers } from '@/types'

export const useInventoryStock = (stocks: VariantsWithSuppliers['stockBySupplier']) => {
  const totalRemaining = stocks.reduce((acc, current) => {
    if (current.remainingMl === null) return acc
    return acc + current.remainingMl
  }, 0)

  const totalVolumeML = stocks.reduce((acc, current) => {
    if (current.totalVolumeMl === null) return acc
    return acc + current.totalVolumeMl
  }, 0)

  const totalRemainingPercentage = (totalRemaining / totalVolumeML) * 100
  const stockStatus = getPercentageStockStatus(totalRemaining, totalVolumeML).toLowerCase() as Lowercase<StockStatus>

  return {
    totalRemaining,
    totalVolumeML,
    totalRemainingPercentage,
    stockStatus
  }
}
