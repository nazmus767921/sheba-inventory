'use client'

import { IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Bottle } from '@/features/medicine/components/initial-bottle-list/bottle'
import { FormModal } from '@/features/medicine/components/initial-bottle-list/supplier-form-modal'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import { cn } from '@/lib/utils'
import { useModalState, useUIStoreActions } from '@/stores/ui.store'

// -------------------- Table Header ------------------
const TableHeader = (props: { className?: string }) => {
  return (
    <div
      className={cn('dark:bg-accent/30 bg-accent text-accent-foreground rounded text-xs font-medium', props.className)}
    >
      <span>Supplier</span>
      <span>Bottles</span>
      <span>Bottle Size</span>
      <span>Remaining</span>
    </div>
  )
}

// ----------- Main Component --------------

interface InitialBottlesListProps {
  variantIndex: number
}

export const InitialBottlesList = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {} as InitialBottlesListProps,
  render: function InitialBottleListRender({ form, ...props }) {
    const gridClass = 'grid w-full grid-cols-[repeat(4,1fr)_0.5fr] gap-x-1 px-0.25 place-items-center'

    const isModalOpen = useModalState()
    const { changeModalState } = useUIStoreActions()

    const handleModalOpen = (open: boolean) => {
      changeModalState(open)
    }

    return (
      <div className='space-y-2'>
        {/* Table Header */}
        <TableHeader className={cn(gridClass, 'px-1.5 py-1.5')} />

        {/* Table Body - List */}
        <form.AppField name={`variants[${props.variantIndex}].bottles`} mode='array'>
          {(field) => {
            const bottles = field.state.value

            const hasBottles = bottles?.length > 0

            return hasBottles ? (
              bottles.map((bottle, index) => (
                <Bottle
                  key={`${bottle.supplierId}-${props.variantIndex}-${bottle?.id ?? index}`} // add bottle id to the Bottle type and use it here
                  bottle={bottle}
                  className={gridClass}
                  onEdit={(bottleId) => handleModalOpen(true)}
                />
              ))
            ) : (
              <div className='text-muted-foreground mx-auto text-center text-xs'>Please, add initial bottles.</div>
            )
          }}
        </form.AppField>

        {/* Add Another Bottle */}
        <Button
          type='button'
          size={'sm'}
          className='bg-muted/70 text-primary w-full rounded-2xl font-semibold'
          onClick={() => handleModalOpen(true)}
        >
          <IconPlus /> Add
        </Button>

        {/* Modal Form  */}
        <FormModal form={form} open={isModalOpen} changeModalState={handleModalOpen} />
      </div>
    )
  }
})
