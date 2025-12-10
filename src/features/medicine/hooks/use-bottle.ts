import { useCallback } from 'react'
import { toast } from 'sonner'
import { useBottleStock } from '@/features/medicine/queries-n-mutations/inventory.mutations'
import { isNotEmpty, toastMutation } from '@/lib/helpers'
import type { VariantsWithSuppliers } from '@/types'

export const useBottle = (stock: VariantsWithSuppliers['stockBySupplier'][number], medicine: VariantsWithSuppliers) => {
  const { mutateAsync: useBottle, isPending: isUsingBottle, isError: isUseBottleError, variables } = useBottleStock()

  const handleDeduct = useCallback(
    async (usedMl: number) => {
      if (isNotEmpty(stock.remainingMl) && stock.remainingMl <= 0) {
        toast.error("Cannot use bottle. It's empty!")
        return
      }
      if (isNotEmpty(stock.remainingMl) && stock.remainingMl < usedMl) {
        // NOTE: future feature: if usage quantity is greater than the ramaining a modal should take confimation if uesr is sure if he wants to use the remaining or decline.
        toast.error(`Insufficient stock! Only ${stock.remainingMl} ML remaining.`)
        return
      }

      toastMutation(
        useBottle,
        { bottleId: stock.bottleId, usedMl },
        {
          loading: `Deducting From ${medicine.name} | ${stock.supplierCode}`,
          success: `Success: deducted from ${medicine.name} | ${stock.supplierCode}`,
          error: `Failed to deduct from ${medicine.name} | ${stock.supplierCode}`
        }
      )
    },
    [stock, useBottle, medicine.name]
  )

  const handleAdjust = useCallback(() => {
    toast.info('Not implemented yet!') // NOTE: have to use the adjust api route for increase
  }, [])

  return {
    deduct: handleDeduct,
    isUsingBottle,
    adjust: handleAdjust,
    isUseBottleError,
    variables
  }
}
