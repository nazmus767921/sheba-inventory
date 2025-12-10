import { mutationOptions, useQueryClient } from '@tanstack/react-query'
import { deleteVariantAction } from '@/actions/medicine.action'
import type { MedicineFormType } from '@/features/medicine/form/medicine-form.defaults'
import { medicineQueryKeys } from '@/features/medicine/queries-n-mutations/query-keys'
import { formatToTwoDecimals } from '@/lib/helpers/numbers'
import type { CreateMedicineWithVariantsParams, NewMedicine, OptionalMedicineIdVariant } from '@/types/backend'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                               OPTIONS CREATOR                              */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const createAddMedicineQueryOptions = () => {
  return mutationOptions({
    mutationFn: async (medicine: MedicineFormType) => {
      const { name, variants: variantsWithMeta } = medicine
      const variants = variantsWithMeta.map((v) => v.variant)

      const newMedicine: NewMedicine = {
        name,
        isActive: true // NOTE: should be dynamic
      }

      const medicineVariants: OptionalMedicineIdVariant[] = variants.map((variant) => {
        return {
          potency: variant.potencyDisplay,
          lowStockThresholdMl: formatToTwoDecimals(variant.lowStockThresholdMl),
          category: variant.category
        }
      })
      const submitValues: CreateMedicineWithVariantsParams = {
        ...newMedicine,
        variants: medicineVariants
      }
      return null
      // return createMedicineWithVariants(submitValues)
    }
  })
}

export const createDeleteMedicineVariantOptions = () => {
  const queryClient = useQueryClient()
  return mutationOptions({
    mutationFn: async (variantId: string) => {
      const response = await deleteVariantAction(variantId)

      if (!response.success) {
        console.log({ error: response.message })
        throw new Error(`Failed to delete Variant | ID: ${variantId}`)
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: medicineQueryKeys.base()
      })
  })
}
