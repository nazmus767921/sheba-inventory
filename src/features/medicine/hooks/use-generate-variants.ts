import { useCallback } from 'react'
import {
  useGeneratedMedicineVariants,
  useMedicineVariantGeneratorActions,
  useVariantsGeneratorPotencyKeywords
} from '@/features/medicine/stores/medicine-variants-generator.store'
import type { VariantFormType } from '@/features/medicine/types'

export const useGenerateVariants = () => {
  const variants = useGeneratedMedicineVariants()
  const potencyKeywords = useVariantsGeneratorPotencyKeywords()
  const { setPotencyKeywords, generateVariants, removeVariant, removePotencyKeyword } =
    useMedicineVariantGeneratorActions()

  const handleRemove = useCallback(
    ({ key, keyword }: VariantFormType) => {
      removeVariant(key)
      removePotencyKeyword(keyword)
    },
    [removePotencyKeyword, removeVariant]
  )

  return {
    potencyKeywords,
    setPotencyKeywords,
    variants,
    removeVariant: handleRemove,
    generateVariants
  }
}
