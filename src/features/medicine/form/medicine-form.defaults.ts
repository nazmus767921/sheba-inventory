import { formOptions } from '@tanstack/react-form'
import type { VariantFormTypeWithStateMeta } from '@/features/medicine/types'

export type MedicineFormType = {
  name: string
  variants: VariantFormTypeWithStateMeta[]
}

export const medicineVariantFormDefaults: MedicineFormType = {
  name: '',
  variants: []
}

export const medicineVariantsFormOptions = formOptions({
  defaultValues: medicineVariantFormDefaults
  // validators: {
  //   onSubmit:
  // }
})
