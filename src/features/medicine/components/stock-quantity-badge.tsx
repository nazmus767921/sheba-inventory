import type { ComponentProps } from 'react'
import RadialPercentageBar from '@/components/radial-percentage-bar'
import { Badge } from '@/features/medicine/components/chip-badge'
import { getStockStatusColor, type StockStatus } from '@/features/medicine/constants/stock'
import { isNotEmpty } from '@/lib/helpers'
import { cn } from '@/lib/utils'

type StockQuantityBadgeProps = ComponentProps<typeof RadialPercentageBar> &
  Omit<ComponentProps<typeof Badge>, 'variant'> & {
    variant: Lowercase<StockStatus>
  }

export function StockQuantityBadge(props: StockQuantityBadgeProps) {
  const badgeVariant = isNotEmpty(props.variant) ? 'custom' : ('normal' as ComponentProps<typeof Badge>['variant'])
  const classes = getStockStatusColor(props.variant.toUpperCase() as StockStatus)

  return (
    <div className='flex items-center gap-1.25 px-0.5 py-0.5 select-none sm:gap-2'>
      <RadialPercentageBar percent={props.percent} barColor={`var(${classes.icon})`} />
     {props.children && <Badge
        variant={badgeVariant}
        className={cn(
          'h-12 min-w-18 rounded border-0 font-semibold',
          classes.background,
          classes.border,
          classes.text,
          classes.icon
        )}
      >
        {props.children}
        <span>ML</span>
      </Badge>}
    </div>
  )
}
