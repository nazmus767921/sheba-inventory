import { queryOptions } from '@tanstack/react-query'
import { getMedicinesAction, getVariantDetailsAction } from '@/actions/medicine.action'
import type { GetVariantsWithSupplierStockResult } from '@/db/services/medicine.service'
import { medicineQueryKeys } from '@/features/medicine/queries-n-mutations/query-keys'
import { isNotEmpty } from '@/lib/helpers'
import type { VariantsWithSuppliers } from '@/types/backend'
import type { CustomQueryOptions } from '@/types/react-query-support-types-lib'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                   CONFIG                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
const configs = {
  staletime: 5 * 60 * 1000
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                    TYPES                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
type Params = {
  name?: string | null
  page: number
  limit: number
}

export type Result = GetVariantsWithSupplierStockResult

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                               OPTIONS CREATOR                              */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export const createGetMedicinesSummaryQueryOptions = (
  params: Params,
  options?: CustomQueryOptions<GetVariantsWithSupplierStockResult>
) => {
  const normalizedName = params.name?.trim() || ''

  return queryOptions({
    ...options,
    queryKey: medicineQueryKeys.list(normalizedName, params.page, params.limit),
    queryFn: async (): Promise<GetVariantsWithSupplierStockResult> => {
      const query = {
        name: normalizedName ?? '',
        page: params.page,
        limit: params.limit
      }

      const response = await getMedicinesAction(query)

      if (!response.success) return { rows: [], total: 0 }
      return response.data
    },
    staleTime: configs.staletime
  })
}

export const createGetVariantsWithSuppliersOptions = (params: Params, options?: CustomQueryOptions<Result>) => {
  const normalizedName = params.name?.trim() || ''
  const normalizedPage = isNotEmpty(params.page) || params.page !== 0 ? params.page : 1
  const normalizedLimit = isNotEmpty(params.limit) ? params.limit : 20

  return queryOptions({
    ...options,
    queryKey: medicineQueryKeys.list(normalizedName, params.page, params.limit),
    queryFn: async (): Promise<Result> => {
      const query = {
        name: normalizedName ?? '',
        page: normalizedPage,
        limit: normalizedLimit
      }

      const response = await getMedicinesAction(query)

      if (!response.success) return { rows: [], total: 0 }
      return response.data
    },
    staleTime: configs.staletime
  })
}

export const createGetVariantDetailsOptions = (
  ids: Parameters<typeof getVariantDetailsAction>[0],
  options?: CustomQueryOptions<VariantsWithSuppliers | null>
) => {
  return queryOptions({
    ...options,
    queryKey: medicineQueryKeys.variantDetails(ids.variantId, ids.medicineId),
    queryFn: async (): Promise<VariantsWithSuppliers | null> => {
      const response = await getVariantDetailsAction(ids)

      if (!response.success) return null
      return response.data
    },
    staleTime: configs.staletime
  })
}
