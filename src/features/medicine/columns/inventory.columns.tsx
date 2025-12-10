/** biome-ignore-all lint/suspicious/noExplicitAny: <Intentional> */

import { type ColumnDef, createColumnHelper } from '@tanstack/react-table'
import { InventoryVariantRowActions } from '@/features/medicine/components/inventory-variant-row-actions'
import { SerialBadge } from '@/features/medicine/components/serial-badge'
import { StockQuantityDesktop } from '@/features/medicine/components/stock-quantity-desktop'
import { StockUseButton } from '@/features/medicine/components/stock-use-btn'
import { ML_IN_A_SINGLE_USE } from '@/features/medicine/constants/stock'
import { useBottle } from '@/features/medicine/hooks/use-bottle'
import { formatDate } from '@/lib/helpers'
import { cn } from '@/lib/utils'
import type { VariantsWithSuppliers } from '@/types/backend'

const columnHelper = createColumnHelper<VariantsWithSuppliers>()

export function createInventoryColumns(data: VariantsWithSuppliers[]): ColumnDef<VariantsWithSuppliers, any>[] {
  const staticColumns: ColumnDef<VariantsWithSuppliers, any>[] = [
    columnHelper.display({
      id: 'serial',
      maxSize: 30,
      cell: ({ row }) => <SerialBadge>{row.index + 1}</SerialBadge>
    }),

    columnHelper.accessor('name', {
      id: 'medicine',
      enableSorting: true,
      header: 'Medicine',
      cell: ({ getValue }) => <span className='text-primary font-medium'>{getValue()}</span>
    }),

    columnHelper.display({
      id: 'total_remaining_ml',
      header: 'Total Remaining',
      cell: ({ row }) => {
        const stocks = row.original.stockBySupplier

        return <StockQuantityDesktop stocks={stocks} />
      }
    }),

    columnHelper.display({
      id: 'last_updated',
      header: () => <div className='flex justify-end'>Last Updated</div>,
      cell: ({ row }) => {
        const date = row.original.updatedAt
        return <div className='text-muted-foreground flex justify-end'>{formatDate(date)}</div>
      }
    }),

    columnHelper.display({
      id: 'actions',
      enableHiding: false,
      size: 32,
      cell: ({ row }) => {
        const medicine = row.original
        return <InventoryVariantRowActions medicineVariant={medicine} />
      }
    })
  ]

  /* ----------------------------- Dynamic Columns ---------------------------- */

  const uniqueSuppliers = data.reduce<VariantsWithSuppliers['stockBySupplier']>((acc, row) => {
    row.stockBySupplier?.forEach((supplier) => {
      if (!acc.some((s) => s.supplierId === supplier.supplierId)) {
        acc.push(supplier)
      }
    })
    return acc
  }, [])

  const dynamicSupplierColumns = uniqueSuppliers.map((supplier) => {
    return columnHelper.accessor((row) => row.stockBySupplier?.find((s) => s.supplierId === supplier.supplierId), {
      id: `supplier_${supplier.supplierId}`,
      header: () => (
        <div className='flex w-full flex-1 justify-center'>{supplier.supplierCode ?? supplier.supplierName}</div>
      ),

      cell: ({ getValue, row }) => {
        const stock = getValue()
        const medicine = row.original

        const { deduct, isUsingBottle, isUseBottleError, variables } = useBottle(
          stock ?? {
            bottleId: '',
            supplierId: '',
            supplierName: '',
            supplierCode: null,
            supplierCountry: '',
            totalBottles: 0,
            totalVolumeMl: 0,
            remainingMl: null,
            expiry: null
          },
          medicine
        )

        if (!stock || stock.remainingMl === null)
          return <div className='text-muted-foreground flex items-center justify-center'>—</div>

        /* -------------------------------- Handlers -------------------------------- */

        return (
          <div className='flex items-center justify-center gap-1'>
            <StockUseButton
              onClick={() => deduct(ML_IN_A_SINGLE_USE)}
              usedMl={ML_IN_A_SINGLE_USE}
              disabled={isUsingBottle || stock.remainingMl === 0}
              state={isUsingBottle ? 'in-use' : isUseBottleError ? 'error' : 'default'}
            >
              <span>
                <span className={cn('font-medium')}>
                  {stock.remainingMl === 0
                    ? '-'
                    : isUsingBottle
                      ? stock.remainingMl - (variables?.usedMl ?? 0)
                      : stock.remainingMl}
                </span>{' '}
                {stock.remainingMl !== 0 && <span className='text-xs'>ML</span>}
              </span>
            </StockUseButton>

            <div className='flex items-center gap-1'></div>
          </div>
        )
      }
    })
  })

  return [staticColumns[0], staticColumns[1], ...dynamicSupplierColumns, ...staticColumns.slice(2)]
}
