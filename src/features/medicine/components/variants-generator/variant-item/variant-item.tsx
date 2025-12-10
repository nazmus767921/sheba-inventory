'use client'

import { Field } from '@/components/ui/field'
import { InitialBottlesList } from '@/features/medicine/components/initial-bottle-list'
import { ListItem } from '@/features/medicine/components/list-item'
import { VariantCategorySelector } from '@/features/medicine/components/variants-generator/variant-item/__category-selector'
import { TopRow } from '@/features/medicine/components/variants-generator/variant-item/__top-row'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import type { VariantCategory, VariantFormTypeWithStateMeta } from '@/features/medicine/types'
import { cn } from '@/lib/utils'

// --------------- Main Component -----------------

interface VariantItemProps {
  item: VariantFormTypeWithStateMeta
  className?: string
  onRemove?: (item: VariantFormTypeWithStateMeta) => void
  index: number
}

export const VariantItem = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {} as VariantItemProps,
  render: function VariantItemRender({ form, ...props }) {
    // Destructured
    const { meta, variant } = props.item

    return (
      <ListItem
        className={cn(
          props.className,
          'bg-card ease-fluid rounded-2xl pt-3 pr-2 pb-3 shadow transition-all duration-300',
          // "data-[expanded=true]:pb-0.5"
          // styles for representing variant medicine type
          {
            'after:bg-muted-foreground': variant.category === 'dilution',
            'after:bg-rose-500 dark:after:bg-rose-700': variant.category === 'mother',
            'after:bg-green-400': variant.category === 'biochemic'
          }
        )}
      >
        {/* Top Row */}
        <TopRow index={props.index} form={form} item={props.item} onRemove={props.onRemove} />

        {/* Category Selector */}
        {variant.category !== 'mother' && (
          <Field className='col-span-full mt-2 w-full'>
            <form.Field name={`variants[${props.index as number}].variant.category`}>
              {(field) => (
                <VariantCategorySelector
                  form={form}
                  value={field.state.value}
                  onValueChange={(value) => field.handleChange(value as VariantCategory)}
                />
              )}
            </form.Field>
          </Field>
        )}
      </ListItem>
    )
  }
})
