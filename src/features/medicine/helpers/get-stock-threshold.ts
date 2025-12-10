import { type StockStatus, StockThreshold } from '@/features/medicine/constants/stock'

/**
 * Calculates the percentage of remaining stock and determines the StockStatus
 * based on predefined StockThresholds.
 *
 * @param remaining The number of remaining items in stock.
 * @param total The total capacity or initial quantity of the stock.
 * @returns The determined StockStatus ("DEPLETED", "LOW", "NORMAL", or "HIGH").
 */
export function getPercentageStockStatus(remaining: number, total: number): StockStatus {
  if (total <= 0) {
    return 'DEPLETED'
  }

  const percent = (remaining / total) * 100

  let status: StockStatus

  if (percent > StockThreshold.HIGH) {
    status = 'HIGH'
  } else if (percent > StockThreshold.NORMAL) {
    status = 'NORMAL'
  } else if (percent > StockThreshold.LOW) {
    status = 'LOW'
  } else {
    status = 'DEPLETED'
  }

  return status
}
