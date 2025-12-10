'use client'

import { IconInfoHexagon } from '@tabler/icons-react'
import { useQuery } from '@tanstack/react-query'
import { useMemo } from 'react'
import AdminPageHeader from '@/components/admin-page-header'
import { ClearSearch } from '@/components/clear-search'
import { DataTable } from '@/components/data-table'
import Pagination from '@/components/pagination'
import Search from '@/components/search'
import { ItemGroup } from '@/components/ui/item'
import { Spinner } from '@/components/ui/spinner'
import { createInventoryColumns } from '@/features/medicine/columns/inventory.columns'
import { ListFilters } from '@/features/medicine/components/inventory-list-filters'
import { VariantItem } from '@/features/medicine/components/inventory-variant-item'
import { PageSizeSelector } from '@/features/medicine/components/page-size-selector'
import { createGetVariantsWithSuppliersOptions } from '@/features/medicine/queries-n-mutations/medicine.query-options'
import usePaginationSearch from '@/hooks/use-pagination-and-search'
import { cn } from '@/lib/utils'

export default function InventoryPage() {
  const { query, page, limit } = usePaginationSearch({
    initialLimit: 50
  })

  const {
    data: responseData = { rows: [], total: 0 },
    isPending,
    isError
  } = useQuery(
    createGetVariantsWithSuppliersOptions(
      {
        name: query,
        page,
        limit
      }
      // { enabled: false },
    )
  )

  const medicines = responseData.rows //?? (staticData.data as unknown as VariantsWithSuppliers[]) // HACK: FOR DEVELOPMENT - REPLACE `?? staticData.data` with `responseData.data` IN PROD.
  const columns = useMemo(() => createInventoryColumns(medicines), [medicines])

  // HACK: FOR DEVELOPMENT - UNCOMMENT THIS IN PRODUCTION
  if (isPending) return <Spinner className='size-6' />
  if (isError) return <div className='fill-size text-destructive p-6 text-center'>Something went wrong!</div>

  const totalRows = responseData.total
  const rowsPerPage = limit
  const totalPages = Math.ceil(totalRows / rowsPerPage) || 1
  const showingRowsCount = limit <= totalRows ? limit : totalRows
  const paginationMessage = `Showing ${showingRowsCount} of ${totalRows}`

  return (
    <div className='container mx-auto grid min-h-full grid-rows-1 space-y-6'>
      {/* <AdminPageHeader
        description="Homeopathic Dilutions, Mother Tinctures & Biochemic Remedies List"
        action={<ActionButton text={actionButtonText} href="/medicines/new" />}
      /> */}

      <section className='@container/main grid min-h-full grid-cols-1 grid-rows-[auto_1fr] space-y-6 px-4 pb-12'>
        <div className='@container flex flex-wrap items-center justify-between gap-4'>
          <div className='mx-auto flex max-w-sm gap-2 @lg:mx-0'>
            <Search placeholder='Search medicines' />
            <ClearSearch />
          </div>
          <div className='mx-auto hidden @lg:mx-0 @2xl/main:block'>
            <Pagination totalPages={totalPages} />
          </div>
        </div>

        <div className='flex flex-col space-y-2'>
          <div className='text-muted-foreground flex items-center justify-between px-1'>
            {paginationMessage}
            <PageSizeSelector sizes={[20, 50, 100, 200] as const} defaultSize={100} />
          </div>

          {/* Desktop table view */}
          <div className='hidden grow @2xl/main:block'>
            <DataTable
              columns={columns}
              data={medicines}
              manualPagination={true}
              rowCount={totalPages}
              setRowClassName={(rowData) =>
                cn('transition-all ease-out-expo', {
                  'bg-red-500/50 dark:bg-red-500/10 hover:bg-red-500/50 dark:hover:bg-red-500/10 text-red-900! dark:text-red-300!':
                    rowData.lowStock
                })
              }
            />
          </div>

          {/* Mobile View */}
          <div className='flex grow flex-col @2xl/main:hidden'>
            <ListFilters />
            <ItemGroup role='listbox' className='group bg-muted dark:bg-muted/30 gap-0 rounded p-2'>
              {medicines.length > 0 ? (
                medicines.map((medicine, index) => {
                  const isLowStock = medicine.lowStock
                  return <VariantItem key={medicine.id} index={index} medicine={medicine} isLowStock={isLowStock} />
                })
              ) : (
                <NoMedicinesMessage />
              )}
            </ItemGroup>
            <div className='mx-auto mt-auto pt-6 @lg:mx-0'>
              <Pagination totalPages={totalPages} />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function NoMedicinesMessage() {
  return (
    <div className='text-muted-foreground flex min-h-full items-center justify-center rounded-sm shadow'>
      <span className='flex items-center gap-1'>
        <IconInfoHexagon /> No Results.
      </span>
    </div>
  )
}
