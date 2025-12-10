import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { generateVariants } from '@/features/medicine/helpers/generate-variants'
import type { VariantFormType } from '@/features/medicine/types'

type PotencyKeyword = string

type VariantFormTypeWithStateMeta = {
  variant: VariantFormType
  meta: {
    isInitial?: boolean
  }
}

/* -------------------------------------------------------------------------- */
/*                                STORE TYPINGS                               */
/* -------------------------------------------------------------------------- */

type MedicineVariantGeneratorStoreState = {
  potencyKeywords: PotencyKeyword[]
  variants: VariantFormTypeWithStateMeta[]
}
type MedicineVariantGeneratorStoreActions = {
  actions: {
    // potencies
    setPotencyKeywords: (keywords: PotencyKeyword[]) => void
    removePotencyKeyword: (keyword: PotencyKeyword) => void
    // variants
    generateVariants: (payload: { potencyKeywords: PotencyKeyword[] }) => void
    removeVariant: (key: VariantFormType['key']) => void
  }
}

type MedicineVariantGeneratorStore = MedicineVariantGeneratorStoreState & MedicineVariantGeneratorStoreActions

/* -------------------------------------------------------------------------- */
/*                                    STORE                                   */
/* -------------------------------------------------------------------------- */

const useMedicineVariantGeneratorStore = create<MedicineVariantGeneratorStore>()(
  immer((set) => ({
    potencyKeywords: [],
    variants: [],
    actions: {
      // POTENCIES
      setPotencyKeywords(keywords) {
        return set((state) => {
          state.potencyKeywords = keywords
        })
      },
      removePotencyKeyword(removedKeyword) {
        return set((state) => {
          state.potencyKeywords = state.potencyKeywords.filter(
            (pk) => pk.trim().toLowerCase() !== removedKeyword.trim().toLowerCase()
          )
        })
      },

      // VARIANTS
      generateVariants(payload) {
        return set((state) => {
          const generatedVariants: VariantFormTypeWithStateMeta[] = generateVariants(payload.potencyKeywords).map(
            (v) => ({
              meta: {
                isInitial: false
              },
              variant: v
            })
          )
          console.log({ generatedVariants })

          const existedKeywords = state.variants.map((v) => v.variant.keyword)
          const uniqueVariants = generatedVariants.filter((v) => !existedKeywords.includes(v.variant.keyword))

          state.variants = [...state.variants, ...uniqueVariants]
        })
      },
      removeVariant(key) {
        return set((state) => {
          state.variants = state.variants.filter(({ variant }) => variant.key !== key)
        })
      }
    }
  }))
)

/* -------------------------------------------------------------------------- */
/*                             CUSTOM STATE HOOKS                             */
/* -------------------------------------------------------------------------- */

export const useVariantsGeneratorPotencyKeywords = () =>
  useMedicineVariantGeneratorStore((store) => store.potencyKeywords)

export const useGeneratedMedicineVariants = () => useMedicineVariantGeneratorStore((store) => store.variants)

export const useHasNewKeywords = () => {
  const potencyKeywords = useVariantsGeneratorPotencyKeywords()
  const variants = useGeneratedMedicineVariants()

  const existedKeywords = variants.map((v) => v.variant.keyword)
  return !potencyKeywords.every((keyword) => existedKeywords.includes(keyword))
}

export const useMedicineVariantGeneratorActions = () => useMedicineVariantGeneratorStore((store) => store.actions)
