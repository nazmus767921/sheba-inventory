import type { ReactNode } from 'react'
import type { variantCategories } from '@/features/medicine/constants'

export type VariantCategory = (typeof variantCategories)[number]

export interface Bottle {
  supplierId: string
  supplierCode: string
  supplierName: string
  totalBottles: number
  bottleSize: number
  totalRemaining: number
}

export interface VariantFormType {
  key: string
  keyword: string // The original input tag (e.g., "q", "200")
  potencyDisplay: string // The display value (e.g., "ϕ", "200")
  lowStockThresholdMl: number
  isMotherTincture: boolean
  category: VariantCategory
}

export type VariantCategoriesWithIcon = {
  category: VariantCategory
  icon: ReactNode
}

export type PotencyKeyword = string

export type VariantFormTypeWithStateMeta = {
  bottles: Bottle[]
  variant: VariantFormType
  meta: {
    isInitial?: boolean
  }
}
