'use client'

import { Card } from '@/features/medicine/components/card'
import { TableTitle } from '@/features/medicine/components/table-title'
import { VariantItem } from '@/features/medicine/components/variants-generator/variant-item/variant-item'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import { useGenerateVariants } from '@/features/medicine/hooks/use-generate-variants'
import { cn } from '@/lib/utils'

type TableHeaderProps = {
  className?: string
}
function TableHeader(props: TableHeaderProps) {
  return (
    <div className={cn(props.className, 'ps-3 pt-2 pb-1 *:first:pl-3')}>
      <TableTitle>Potency</TableTitle>
      <TableTitle extras='(mL)'>Low Threshold</TableTitle>

      <TableTitle className='sr-only'>remove row</TableTitle>
    </div>
  )
}

// Main Component
export const VariantsList = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {},
  render: function VariantsListRender({ form }) {
    const { removeVariant } = useGenerateVariants()

    const getTableGridClass =
      'grid grid-cols-[minmax(calc(var(--spacing)*21),1fr)_minmax(calc(var(--spacing)*40),1fr)_3rem] justify-between text-base gap-x-2 place-items-center *:first:justify-self-start'

    return (
      <Card
        className={{
          content: 'p-2'
        }}
      >
        <div className='flex flex-col gap-1.5 shadow'>
          {/* Table Head */}
          <TableHeader className={getTableGridClass} />

          {/* Table Body */}
          <form.AppField name='variants' mode='array'>
            {(field) =>
              field.state.value.map((v, i) => (
                <VariantItem
                  className={cn(getTableGridClass, 'gap-y-0 pr-1')}
                  item={v}
                  onRemove={({ variant }) => {
                    field.removeValue(i)
                    removeVariant(variant)
                  }}
                  key={v.variant.key}
                  // FORM AND INDEX
                  form={form}
                  index={i}
                />
              ))
            }
          </form.AppField>
        </div>
      </Card>
    )
  }
})
