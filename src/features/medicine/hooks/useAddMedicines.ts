import { useMutation } from '@tanstack/react-query'
import { createAddMedicineQueryOptions } from '@/features/medicine/queries-n-mutations/medicine.mutation-options'

export const useAddMedicine = () => {
  return useMutation({
    ...createAddMedicineQueryOptions(),
    onSuccess(data) {
      console.log({ data })
    }
  })
}
