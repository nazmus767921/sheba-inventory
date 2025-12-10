import type { StockStatus } from '@/features/medicine/constants/stock'
import { getPercentageStockStatus } from '@/features/medicine/helpers/get-stock-threshold'
import type { VariantsWithSuppliers } from '@/types'

export const useStockQuantity = (stock: VariantsWithSuppliers['stockBySupplier'][number]) => {
  const totalRemainingPercentage = stock.remainingMl ? (stock.remainingMl / stock.totalVolumeMl) * 100 : 0
  const stockStatus = getPercentageStockStatus(
    stock.remainingMl!,
    stock.totalVolumeMl
  ).toLowerCase() as Lowercase<StockStatus>

  return {
    totalRemainingPercentage,
    stockStatus
  }
}
