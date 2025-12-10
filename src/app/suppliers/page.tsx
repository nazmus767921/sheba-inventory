import { useQuery } from '@tanstack/react-query'
import { ActionButton } from '@/components/action-button'
import AdminPageHeader from '@/components/admin-page-header'
import { ClearSearch } from '@/components/clear-search'
import { DataTable } from '@/components/data-table'
import Pagination from '@/components/pagination'
import Search from '@/components/search'
import { Spinner } from '@/components/ui/spinner'
import { columns } from '@/features/medicine/columns/supplier.columns'
import { createGetSuppliersOptions } from '@/features/medicine/queries-n-mutations/supplier.query-options'
import usePaginationSearch from '@/hooks/use-pagination-and-search'

export default function SuppliersPage() {
  const { query, page, limit } = usePaginationSearch()

  const {
    data: responseData,
    isError,
    isPending
  } = useQuery(
    createGetSuppliersOptions({
      name: query,
      page,
      limit
    })
  )

  /* --------------------------- Conditional Render --------------------------- */
  if (isPending) return <Spinner className='size-6' />
  if (isError) return <div className='text-destructive fill-size p-6 text-center'>Something went wrong!</div>

  const suppliers = responseData.data
  const totalRows = responseData.total
  const rowsPerPage = limit
  const totalPages = Math.ceil(totalRows / rowsPerPage) || 1

  return (
    <div className='space-y-6'>
      <AdminPageHeader
        title='Suppliers'
        description='All the suppliers info'
        action={<ActionButton text='Add Supplier' />}
      />

      <section className='space-y-6 px-4'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex gap-2'>
            <Search placeholder='Search suppliers' />
            <ClearSearch />
          </div>
          <Pagination totalPages={totalPages} />
        </div>

        {/* Desktop table view */}
        <div className='hidden md:block'>
          <DataTable columns={columns} data={suppliers} manualPagination={true} rowCount={totalPages} />
        </div>
      </section>
    </div>
  )
}
