'use client'

import { IconX } from '@tabler/icons-react'
import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { NumericInput } from '@/features/medicine/components/numeric-input'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import type { VariantFormTypeWithStateMeta } from '@/features/medicine/types'
import { sanitizeNumberInput } from '@/lib/helpers/sanitize-number-input'
import { cn } from '@/lib/utils'

type TopRowProps = {
  index: number
  item: VariantFormTypeWithStateMeta
  onRemove?: ((item: VariantFormTypeWithStateMeta) => void) | undefined
}

export const TopRow = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {} as TopRowProps,
  render: function TopRowRender({ form, ...props }) {
    const { variant } = props.item

    return (
      <React.Fragment>
        {/* Potency Name */}
        <span className='max-w-full truncate ps-1 font-semibold tracking-wide'>
          <Badge
            variant={'outline'}
            className={cn('text-md rounded-sm', {
              'pe-0.5': variant.category === 'mother'
            })}
          >
            {variant.potencyDisplay}
            <span
              className={cn(
                'ml-1 rounded-sm bg-rose-500 px-1 py-px text-xs text-rose-50 dark:bg-rose-700/60 dark:text-rose-300',
                {
                  hidden: !variant.isMotherTincture
                }
              )}
            >
              Mother
            </span>
          </Badge>
        </span>

        {/* Threshold Field */}
        <form.Field name={`variants[${props.index as number}].variant.lowStockThresholdMl`}>
          {(field) => (
            <NumericInput
              value={field.state.value}
              onBlur={field.handleBlur}
              min={0}
              onChange={(e) => {
                const value = sanitizeNumberInput(e)
                field.handleChange(value ?? 0)
              }}
              handleDecrease={() => {
                const steps = 1
                const minValue = 0

                field.handleChange((prevValue) => Math.max(prevValue - steps, minValue))
              }}
              handleIncrease={() => {
                const steps = 1

                field.handleChange((prevValue: number) => {
                  return prevValue + steps
                })
              }}
              size={'md'}
              textSize={'sm'}
            />
          )}
        </form.Field>

        {/* Remove Item Button */}
        <Button
          type='button'
          variant={'ghost'}
          size={'icon-sm'}
          className='ms-auto'
          onClick={() => props.onRemove?.(props.item)}
        >
          <IconX />
        </Button>
      </React.Fragment>
    )
  }
})
