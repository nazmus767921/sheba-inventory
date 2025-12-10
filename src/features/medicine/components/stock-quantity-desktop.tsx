import { IconInfoCircle } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { StockQuantityBadge } from '@/features/medicine/components/stock-quantity-badge'
import { useInventoryStock } from '@/features/medicine/hooks/use-inventory-stock'
import { useStockQuantity } from '@/features/medicine/hooks/use-stock-quantity'
import type { VariantsWithSuppliers } from '@/types/backend'

type StockQuantityDesktopProps = {
  stocks: VariantsWithSuppliers['stockBySupplier']
}

export function StockQuantityDesktop({ stocks }: StockQuantityDesktopProps) {
  const { totalRemaining, totalRemainingPercentage, stockStatus } = useInventoryStock(stocks)

  if (!stocks || stocks.length === 0) return null

  return (
    <Tooltip>
      <div className='flex items-center gap-1'>
        <StockQuantityBadge percent={totalRemainingPercentage} variant={stockStatus}>
          {totalRemaining}
        </StockQuantityBadge>
        <TooltipTrigger asChild>
          <Button variant='ghost' size='icon-sm'>
            <IconInfoCircle className='text-muted-foreground/40' />
          </Button>
        </TooltipTrigger>
      </div>
      <TooltipContent arrowClassName='bg-secondary fill-secondary' className='bg-secondary text-secondary-foreground'>
        <div className='relative z-10 space-y-2'>
          {stocks.map((stock) => (
            <StockBadgeWrapper key={stock.supplierId} {...stock} />
          ))}
        </div>
      </TooltipContent>
    </Tooltip>
  )
}

function StockBadgeWrapper(stock: VariantsWithSuppliers['stockBySupplier'][number]) {
  const { totalRemainingPercentage, stockStatus } = useStockQuantity(stock)

  return (
    <div className='flex items-center gap-1'>
      <Button variant='ghost' size='icon-sm' className='w-[7ch] text-xs'>
        <span className='w-[7ch] truncate'>{stock.supplierCode}</span>
      </Button>
      <StockQuantityBadge percent={totalRemainingPercentage} variant={stockStatus}>
        {stock.remainingMl}
      </StockQuantityBadge>
    </div>
  )
}
