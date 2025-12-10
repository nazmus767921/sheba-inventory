'use client'

import { DropletIcon, FlaskConicalIcon, PillIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Field, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import type { VariantCategoriesWithIcon } from '@/features/medicine/types'

const variantCategoriesWithIcons: VariantCategoriesWithIcon[] = [
  {
    category: 'mother',
    icon: <DropletIcon />
  },
  {
    category: 'dilution',
    icon: <FlaskConicalIcon />
  },
  {
    category: 'biochemic',
    icon: <PillIcon />
  }
]

interface VariantCategorySelectorProps extends Omit<ComponentProps<typeof Select>, 'form'> {}

export const VariantCategorySelector = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {} as VariantCategorySelectorProps,
  render: function VariantCategorySelectorRender({ form, ...props }) {
    return (
      <Field className='col-span-full mt-1 w-full'>
        <FieldLabel className='sr-only'>Category</FieldLabel>
        <Select {...props}>
          <SelectTrigger className='bg-input/40! h-8! w-full capitalize'>
            <SelectValue placeholder='Select medicine type' />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Type</SelectLabel>
              {variantCategoriesWithIcons.map(({ category, icon }) => (
                <SelectItem
                  key={category}
                  className='capitalize'
                  value={category}
                  aria-disabled={category === 'mother'}
                  disabled={category === 'mother'}
                >
                  {icon}
                  {category}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    )
  }
})
