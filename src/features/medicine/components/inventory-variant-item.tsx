'use client'

import { useCallback, useMemo, useState } from 'react'
import { Item, ItemActions, ItemContent, ItemGroup, ItemHeader, ItemMedia, ItemTitle } from '@/components/ui/item'
import { InventoryVariantRowActions } from '@/features/medicine/components/inventory-variant-row-actions'
import { SerialBadge } from '@/features/medicine/components/serial-badge'
import { StockQuantityBadge } from '@/features/medicine/components/stock-quantity-badge'
import { StockUseButton } from '@/features/medicine/components/stock-use-btn'
import { ML_IN_A_SINGLE_USE } from '@/features/medicine/constants/stock'
import { useBottle } from '@/features/medicine/hooks/use-bottle'
import { useInventoryStock } from '@/features/medicine/hooks/use-inventory-stock'
import { useStockQuantity } from '@/features/medicine/hooks/use-stock-quantity'
import { isNotEmpty } from '@/lib/helpers'
import { cn } from '@/lib/utils'
import type { VariantsWithSuppliers } from '@/types/backend'

/* -------------------------------------------------------------------------- */
/* MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

type VariantItemProps = {
  index?: number
  isLowStock?: boolean
  medicine: VariantsWithSuppliers
}

/**
 * Renders a single, collapsible medicine variant item.
 * @param {VariantItemProps} props - The component props.
 */
export function VariantItem({ index, isLowStock, medicine }: VariantItemProps) {
  const [isCollapsed, setIsCollapsed] = useState(true)

  const toggleCollapse = useCallback(() => {
    setIsCollapsed((prev) => !prev)
  }, [])

  const hasStocks = medicine.stockBySupplier.length > 0

  // Class names for the main Item container
  const itemClassName = cn(
    'isolate px-0 py-0 gap-0 overflow-hidden bg-secondary last:border-b-transparent dark:last:border-b-transparent transition-all duration-500 ease-out-expo **:transition-all **:duration-500 **:ease-out-expo',
    'first-of-type:rounded-t-md last-of-type:rounded-b-md',
    {
      'is-expanded not-first:mt-2': !isCollapsed,
      'bg-muted/10 backdrop-brightness-95 rounded-none border-b dark:border-b-border border-b-border/70': isCollapsed,
      // IDEA: The Low stock row should change bg color accordingly.
      'bg-red-500/50 dark:bg-red-500/30': isLowStock,
      // ^ When a list item is expanded, the rest of the collapsed list items get faded
      'opacity-100': !isCollapsed,
      'group-has-[.is-expanded]:opacity-10': isCollapsed
    }
  )

  const contentClassName = cn(
    'w-full bg-background px-3 py-3 rounded-t-md transition-all duration-500 ease-out-expo max-h-[1000px]',
    {
      'max-h-0 py-0 px-0': isCollapsed
    }
  )

  return (
    // biome-ignore lint/a11y/useSemanticElements: <intentional>
    <Item role='listitem' size='sm' className={itemClassName}>
      <ListHeader
        isCollapsed={isCollapsed}
        index={index}
        medicine={medicine}
        isLowStock={isLowStock}
        hasStocks={hasStocks}
        toggleCollapse={toggleCollapse}
      />

      <div id='variant-content' className={contentClassName}>
        <ItemContent>
          <ItemGroup role='listbox' className='isolate gap-2'>
            {hasStocks &&
              medicine.stockBySupplier.map((stock) => (
                <Stock key={stock.supplierId} stock={stock} medicine={medicine} />
              ))}
          </ItemGroup>
        </ItemContent>
      </div>
    </Item>
  )
}

/* -------------------------------------------------------------------------- */
/* SUBCOMPONENTS                               */
/* -------------------------------------------------------------------------- */

type ListHeaderProps = {
  isCollapsed: boolean
  index?: number
  medicine: VariantsWithSuppliers
  isLowStock?: boolean
  hasStocks: boolean
  toggleCollapse: () => void
}

/**
 * Header component for the VariantItem, displays name, serial, total stock, and actions.
 */
function ListHeader({ isCollapsed, index, medicine, isLowStock, hasStocks, toggleCollapse }: ListHeaderProps) {
  // Calculate serial number
  const rowSerial: number | null = isNotEmpty(index) ? index + 1 : null

  const { totalRemaining, totalRemainingPercentage, stockStatus } = useInventoryStock(medicine.stockBySupplier)

  const onHeaderClick = () => {
    // Only allow collapsing if there are stocks to show
    if (!hasStocks) return
    toggleCollapse()
  }

  const badgeClassName = cn({
    // Classes when expanded
    'dark:border-muted dark:bg-muted border-primary bg-primary dark:text-muted-foreground text-primary-foreground dark:mix-blend-normal mix-blend-multiply':
      !isCollapsed,
    // Classes for low stock
    'dark:border-red-300/30 border-red-900/30 not-dark:bg-red-500/10 not-dark:text-red-900 dark:text-red-300':
      isLowStock
  })

  const titleClassName = cn({
    'not-dark:text-red-900 dark:text-red-300': isLowStock
  })

  return (
    <ItemHeader
      className={cn('cursor-pointer px-3 py-6', {
        'py-2': !isCollapsed
      })}
      onClick={onHeaderClick}
    >
      <ItemTitle className='text-base'>
        {/* SERIALS */}
        {rowSerial !== null && <SerialBadge className={badgeClassName}>{rowSerial}</SerialBadge>}

        {/* NAME */}
        <span className={titleClassName}>{medicine.name}</span>
      </ItemTitle>

      {/* STOCK QUANTITY & ACTIONS */}
      <div className='flex items-center gap-2'>
        {hasStocks && (
          <div
            className={cn('-trasnlate-0 isolate flex scale-100 items-center gap-2 opacity-100', {
              '-trasnlate-8 scale-80 opacity-0': !isCollapsed
            })}
          >
            <StockQuantityBadge percent={totalRemainingPercentage} variant={stockStatus}>
              {totalRemaining}
            </StockQuantityBadge>
          </div>
        )}
        <ItemActions>
          <InventoryVariantRowActions
            medicineVariant={medicine}
            variant='normal'
            className='hover:bg-secondary opacity-50 hover:opacity-100 hover:mix-blend-multiply'
          />

          {/* Chevron for collapse is often managed by a dedicated button for better a11y, 
              but is omitted here as the whole header is clickable */}
        </ItemActions>
      </div>
    </ItemHeader>
  )
}

interface StockProps {
  stock: VariantsWithSuppliers['stockBySupplier'][number]
  medicine: VariantsWithSuppliers
}

// Default stock structure for useBottle hook initialization
const defaultStock = {
  bottleId: '',
  supplierId: '',
  supplierName: '',
  supplierCode: null,
  supplierCountry: '',
  totalBottles: 0,
  totalVolumeMl: 0,
  remainingMl: null,
  lowStock: false,
  expiry: undefined
}

/**
 * Displays an individual stock item from a specific supplier.
 */
function Stock({ stock, medicine }: StockProps) {
  // Hooks
  const { deduct, isUsingBottle, isUseBottleError, variables } = useBottle(
    stock ?? defaultStock, // Use nullish coalescing for cleaner default
    medicine
  )
  const { totalRemainingPercentage, stockStatus } = useStockQuantity(stock)

  // Derived state for rendering
  const isStockEmpty = stock.remainingMl === null || stock.remainingMl <= 0
  const currentRemainingMl = stock.remainingMl ?? 0
  const usedMl = variables?.usedMl ?? 0

  // Calculate remaining quantity while deduction is in progress (optimistic update)
  const displayRemainingMl = useMemo(() => {
    if (isStockEmpty) return '-'
    if (isUsingBottle) return currentRemainingMl - usedMl
    return currentRemainingMl
  }, [isStockEmpty, isUsingBottle, currentRemainingMl, usedMl])

  return (
    <Item variant='outline' size='sm' className='gap-1 rounded-sm px-1.5 py-2 mix-blend-multiply'>
      {/* SUPPLIER CODE */}
      <ItemMedia variant='default' className='my-auto select-none'>
        <span className='w-[6ch] truncate pl-1 text-sm font-bold uppercase'>{stock.supplierCode}</span>
      </ItemMedia>

      <ItemContent>
        <div className='flex items-center justify-end gap-1'>
          {/* STOCK QUANTITY BADGE */}
          <StockQuantityBadge percent={totalRemainingPercentage} variant={stockStatus}>
            {stock.remainingMl}
          </StockQuantityBadge>

          {/* STOCK USE BUTTON (Deduct action) */}
          {currentRemainingMl !== null ? (
            <StockUseButton
              onClick={() => deduct(ML_IN_A_SINGLE_USE)}
              usedMl={ML_IN_A_SINGLE_USE}
              disabled={isUsingBottle || isStockEmpty}
              state={isUsingBottle ? 'in-use' : isUseBottleError ? 'error' : 'default'}
            >
              <span>
                <span className='font-medium'>{displayRemainingMl}</span>{' '}
                {!isStockEmpty && <span className='text-xs'>ML</span>}
              </span>
            </StockUseButton>
          ) : (
            // Fallback for null remainingMl (no stock info)
            <div className='text-muted-foreground flex items-center justify-center'>—</div>
          )}
        </div>
      </ItemContent>
    </Item>
  )
}
