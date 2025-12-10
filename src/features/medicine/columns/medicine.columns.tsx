import { type ColumnDef, createColumnHelper } from '@tanstack/react-table'
import Link from 'next/link'
import DataTableActionButton from '@/components/data-table-action-button'
import { DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import type { MedicineSummary } from '@/types'

const columnHelper = createColumnHelper<MedicineSummary>()

// biome-ignore lint/suspicious/noExplicitAny: <intentional>
export const columns: ColumnDef<MedicineSummary, any>[] = [
  columnHelper.accessor('name', {
    id: 'medicine',
    enableSorting: true,
    header: 'Medicine',
    cell: ({ getValue }) => <span className='text-primary font-medium'>{getValue()}</span>
  }),

  columnHelper.accessor('totalStock', {
    id: 'total_stock',
    header: 'Total Stock (ml)',
    enableSorting: false,
    cell: ({ getValue }) => <span className='text-muted-foreground'>{getValue()}</span>
  }),

  columnHelper.accessor('variantsCount', {
    id: 'variants_count',
    header: 'Total Variants',
    enableSorting: false,
    cell: ({ getValue }) => <span className='text-muted-foreground'>{getValue()}</span>
  }),

  columnHelper.display({
    id: 'variant_potencies',
    header: 'Potencies',
    cell: ({ row }) => {
      const variants = row.original.variants
      if (!variants?.length) return <span className='text-muted-foreground'>—</span>

      return (
        <div className='flex flex-wrap gap-1'>
          {variants.map((v) => (
            <Link
              key={v.id}
              href={{
                pathname: `/variants/${v.id}`
              }}
            >
              <span
                key={v.id}
                className='bg-secondary text-secondary-foreground rounded px-2 py-0.5 align-baseline text-xs'
              >
                {`${v.potency} | ${v.totalStock}ML`}
              </span>
            </Link>
          ))}
        </div>
      )
    }
  }),

  columnHelper.display({
    id: 'last_updated',
    header: 'Last Updated',
    cell: ({ row }) => {
      const date = row.original.lastUpdated
      return (
        <span className='text-muted-foreground'>
          {date
            ? new Date(date).toLocaleString('en-BD', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
              })
            : '—'}
        </span>
      )
    }
  }),

  columnHelper.display({
    id: 'actions',
    enableHiding: false,
    cell: ({ row }) => {
      const medicine = row.original
      return (
        <DataTableActionButton>
          <DropdownMenuLabel>Actions</DropdownMenuLabel>
          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(medicine.id)}>
            Copy medicine ID
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>View customer</DropdownMenuItem>
          <DropdownMenuItem>View payment details</DropdownMenuItem>
        </DataTableActionButton>
      )
    }
  })
]
