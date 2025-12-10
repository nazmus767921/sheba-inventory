import { useQuery } from '@tanstack/react-query'
import { ActionButton } from '@/components/action-button'
import AdminPageHeader from '@/components/admin-page-header'
import { ClearSearch } from '@/components/clear-search'
import { DataTable } from '@/components/data-table'
import Pagination from '@/components/pagination'
import Search from '@/components/search'
import { Spinner } from '@/components/ui/spinner'
import { columns } from '@/features/medicine/columns/medicine.columns'
import { createGetMedicinesSummaryQueryOptions } from '@/features/medicine/queries-n-mutations/medicine.query-options'
import usePaginationSearch from '@/hooks/use-pagination-and-search'

export default function MedicinesPage() {
  const { query, page, limit } = usePaginationSearch()

  const {
    data: responseData,
    isPending,
    isError
  } = useQuery(
    createGetMedicinesSummaryQueryOptions({
      name: query,
      page,
      limit
    })
  )

  /* --------------------------- Conditional Render --------------------------- */
  const medicines = responseData?.rows ?? []

  if (isPending) return <Spinner className='size-6' />
  if (isError) return <div className='text-destructive fill-size p-6 text-center'>Something went wrong!</div>

  const totalRows = responseData.total
  const rowsPerPage = limit
  const totalPages = Math.ceil(totalRows / rowsPerPage) || 1

  /* -------------------------- Extracted Components -------------------------- */
  const actionBtn = <ActionButton text='Add Medicine' onClick={() => console.log('Added from medicines')} />

  return (
    <div className='space-y-6'>
      <AdminPageHeader
        title='Medicines'
        description='Medicine Families with All Variants and Summary'
        action={actionBtn}
      />

      <section className='space-y-6 px-4'>
        <div className='flex flex-wrap items-center justify-between gap-4'>
          <div className='flex gap-2'>
            <Search placeholder='Search medicines' />
            <ClearSearch />
          </div>
          <Pagination totalPages={totalPages} />
        </div>

        {/* Desktop table view */}
        <div className='hidden md:block'>
          <DataTable columns={columns} data={medicines} manualPagination={true} rowCount={totalRows} />
        </div>

        {/* Mobile card view */}
        <div className='block md:hidden'>
          <div className='flex flex-col gap-4'>
            {medicines.map((med, i) => (
              <article key={med.id} className='flex flex-col overflow-hidden rounded-xl'>
                <div className='text-accent-foreground flex flex-col gap-2 rounded-xl border px-4 py-3'>
                  <div className='text-accent-foreground/70 flex items-center justify-between text-sm'>
                    <span>#{i + 1}</span>
                    <span>Updated: {new Date(med?.updatedAt).toLocaleDateString()}</span>
                  </div>
                  <div className='flex items-center justify-between'>
                    <p className='text-lg font-semibold'>{med.name}</p>
                    <p className='text-sm opacity-80'>Remaining: {med?.totalStock ?? '--'} ML</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
