import type { VariantFormType } from '@/features/medicine/types'
import { nanoid } from 'nanoid'

/**
 * Generates PotencyVariant objects from a list of keywords.
 * This is an internal utility function.
 * @param keywords - Array of string keywords (e.g., ["30", "q", "200"])
 * @returns Array of generated PotencyVariant objects.
 */
export const generateVariants = (keywords: string[]): VariantFormType[] => {
  return keywords.map((keyword) => {
    const lowerCaseKeyword = keyword.toLowerCase()

    // Determine potency display and mother tincture status
    const isMotherTincture = lowerCaseKeyword === 'q'
    const potencyDisplay = isMotherTincture ? 'ϕ' : keyword

    const newGeneratedvariant: VariantFormType = {
      key: nanoid(),
      keyword: keyword,
      potencyDisplay: potencyDisplay,
      lowStockThresholdMl: Math.ceil(Math.random() * 20000),
      isMotherTincture: isMotherTincture,
      category: isMotherTincture ? 'mother' : 'dilution'
    }

    return newGeneratedvariant
  })
}
