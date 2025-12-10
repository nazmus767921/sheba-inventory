export type StockStatus = keyof typeof StockStatusClasses

export const StockStatusClasses = {
  // Stock is critically low or depleted (Use for zero or near-zero stock)
  DEPLETED: {
    text: 'text-red-700 dark:text-red-400',
    background: 'bg-red-100 dark:bg-red-900',
    border: 'border-red-500',
    icon: '--color-red-500',
    label: 'Depleted'
  },

  // Stock is low (Use for stock below a minimum threshold)
  LOW: {
    text: 'text-amber-700 dark:text-amber-400',
    background: 'bg-amber-100 dark:bg-amber-900',
    border: 'border-amber-500',
    icon: '--color-amber-500',
    label: 'Low'
  },

  // Stock is at a healthy, normal level
  NORMAL: {
    text: 'text-gray-700 dark:text-gray-300',
    background: 'bg-gray-100 dark:bg-gray-800',
    border: 'border-gray-400',
    icon: '--color-gray-400',
    label: 'Normal'
  },

  // Stock is high (Use for stock exceeding target or maximum capacity)
  HIGH: {
    text: 'text-green-700 dark:text-green-400',
    background: 'bg-green-100 dark:bg-green-900',
    border: 'border-green-500',
    icon: '--color-green-500',
    label: 'High'
  }
} as const

export const StockThreshold: Record<StockStatus, number> = {
  DEPLETED: 0,
  LOW: 30,
  NORMAL: 70,
  HIGH: 100
} as const

export const getStockStatusColor = (status: StockStatus) => StockStatusClasses[status]

export const ML_IN_A_SINGLE_USE = 30 as const
