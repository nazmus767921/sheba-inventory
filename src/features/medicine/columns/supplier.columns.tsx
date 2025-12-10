import { type ColumnDef, createColumnHelper } from '@tanstack/react-table'
import type { Supplier } from '@/types'

const columnHelper = createColumnHelper<Supplier>()

// biome-ignore lint/suspicious/noExplicitAny: <intensional>
export const columns: ColumnDef<Supplier, any>[] = [
  columnHelper.accessor('name', {
    id: 'name',
    header: 'Supplier',
    cell: ({ getValue }) => <span className='text-primary font-medium'>{getValue()}</span>
  }),

  columnHelper.accessor('contact', {
    id: 'contact',
    header: 'Contact',
    cell: ({ getValue }) => <span className='text-muted-foreground'>{getValue()}</span>
  }),

  columnHelper.accessor('address', {
    id: 'address',
    header: 'Address',
    cell: ({ getValue }) => <span className='text-muted-foreground'>{getValue()}</span>
  }),

  columnHelper.display({
    id: 'lastUpdated',
    header: 'Last Updated',
    cell: ({ row }) => {
      const date = row.original.updatedAt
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
  })
]
