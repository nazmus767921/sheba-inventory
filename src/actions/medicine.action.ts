'use server'

import {
  deleteVariant,
  type GetVariantsWithSupplierStockResult,
  getVariantsWithSupplierStock,
  searchVariants
} from '@/db/services/medicine.service'
import { createResponse, type ResponseType, tryCatch } from '@/lib/utils'
import type { VariantsWithSuppliers } from '@/types/backend'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                    TYPES                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
interface getMedicinesActionQuery {
  name?: string
  potency?: string
  supplierId?: string
  lowStock?: boolean
  page: number
  limit: number
}

type getMedicinesActionResponse = ResponseType<GetVariantsWithSupplierStockResult>

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                   ACTIONS                                  */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
//Get single Medicine Variant with Suppliers and Stocks
export const getVariantDetailsAction = async (ids: {
  variantId: string
  medicineId: string
}): Promise<ResponseType<VariantsWithSuppliers>> => {
  const { variantId, medicineId } = ids

  if (!variantId) return createResponse.failure('Variant id is required!')
  const result = await getVariantsWithSupplierStock({
    variantIds: variantId ? [variantId] : undefined,
    medicineId
  })

  if (result.total === 0) return createResponse.failure('No variant found')

  return createResponse.success(result.rows[0])
}

// Get Multiple Medicine Variants and Suppliers and Stocks
export const getMedicinesAction = async (query?: getMedicinesActionQuery): Promise<getMedicinesActionResponse> => {
  let variantIds: string[] = []
  let hasSearchFilters: boolean = false

  let result: GetVariantsWithSupplierStockResult = {
    rows: [],
    total: 0
  }
  // HACK: uncomment in PROD
  // if (query) {
  //   const { name, potency, supplierId, lowStock, page, limit } = query

  //   // Step 1: Run variant search if any filter is present
  //   hasSearchFilters = !!name || !!potency || !!supplierId || lowStock === true

  //   if (hasSearchFilters) {
  //     const { ids } = await searchVariants({
  //       name,
  //       potency,
  //       supplierId,
  //       lowStock
  //     })

  //     variantIds = ids

  //     if (variantIds.length === 0)
  //       return createResponse.success({
  //         rows: [],
  //         total: 0
  //       }) // If filters found no matching variants
  //   }

  //   // Step 2: If no filters, fetch baseline medicines list
  //   result = await getVariantsWithSupplierStock({
  //     variantIds: variantIds.length ? variantIds : undefined,
  //     page,
  //     limit
  //   })
  // }

  result = {
    rows: [
      {
        id: 'mz2tak825hhj2cbjbcb6q7tv',
        name: 'Arnica Mont 200C',
        potency: '200C',
        description: null,
        isActive: true,
        createdAt: '2025-11-18T13:05:06.668Z',
        updatedAt: '2025-11-18T13:05:06.668Z',
        medicineId: 'lvfqnnhb2f00xnrirq2r3xuh',
        totalRemainingMl: 900,
        lowStock: false,
        stockBySupplier: [
          {
            variantId: 'mz2tak825hhj2cbjbcb6q7tv',
            supplierId: 'muleu44orie31pjao4ihxvfb',
            supplierName: 'Kent Homoeopathic Pharmacy',
            supplierCode: 'KENT',
            supplierCountry: 'Pakistan',
            totalBottles: 2,
            totalVolumeMl: 900,
            remainingMl: 900,
            expiry: null,
            bottleId: 'z9tyzy50qpoeb64k99ug3ilq'
          }
        ]
      },
      {
        id: 'dkd5l8jup9v2htqmbuyvoqay',
        name: 'Nux Vomica 30C',
        potency: '30C',
        description: null,
        isActive: true,
        createdAt: '2025-11-14T13:24:02.398Z',
        updatedAt: '2025-11-14T13:24:02.398Z',
        medicineId: 'coou0vdylku1kjeifwy2jv17',
        totalRemainingMl: 750,
        lowStock: false,
        stockBySupplier: [
          {
            variantId: 'dkd5l8jup9v2htqmbuyvoqay',
            supplierId: 'muleu44orie31pjao4ihxvfb',
            supplierName: 'Kent Homoeopathic Pharmacy',
            supplierCode: 'KENT',
            supplierCountry: 'Pakistan',
            totalBottles: 2,
            totalVolumeMl: 900,
            remainingMl: 750,
            expiry: '2026-01-07',
            bottleId: 'feiz33e4oua84t6hjwfpc7jg'
          }
        ]
      }
    ],
    total: 2
  }
  console.log(JSON.stringify(result, null, 2))

  return createResponse.success(result)
}

export const deleteVariantAction = async (variantId: string) => {
  const [_, error] = await tryCatch(deleteVariant(variantId))

  if (error) {
    return createResponse.failure(error.message)
  }

  return createResponse.success(`Deleted variant : ${variantId}`)
}
