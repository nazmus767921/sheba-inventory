import { IconBuildingWarehouse } from '@tabler/icons-react'
import { useId } from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'

type SupplierSelectorProps = {}

export const SupplierSelector: React.FC<SupplierSelectorProps> = () => {
  const id = useId()
  return (
    <FieldGroup>
      <Field>
        {/* Label */}
        <FieldLabel htmlFor={id} className='ps-1'>
          <IconBuildingWarehouse className='text-primary size-5' /> Supplier
        </FieldLabel>

        {/* Options */}
        <Select>
          <SelectTrigger className='w-full' id={id}>
            <SelectValue placeholder='Select a supplier' />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Bangladesh</SelectLabel>
              <SelectItem value='est'>Deeplaid Ltd.</SelectItem>
              <SelectItem value='cst'>Apex Pharma co.</SelectItem>
            </SelectGroup>

            <SelectGroup>
              <SelectLabel>Pakistan</SelectLabel>
              <SelectItem value='est'>Kent Pharma Ltd.</SelectItem>
              <SelectItem value='cst'>Pakistan Homoe Ltd.</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>
    </FieldGroup>
  )
}
