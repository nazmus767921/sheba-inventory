// features/medicines/queries-n-mutations/medicine-query-options.ts

import { queryOptions } from '@tanstack/react-query'
import axios, { type AxiosResponse } from 'axios'
import type { Supplier } from '@/types'
import type { CustomQueryOptions } from '@/types/react-query-support-types-lib'

type Params = {
  name?: string | null
  page: number
  limit: number
}

const configs = {
  staletime: 5 * 60 * 1000
}

type Result = {
  data: Supplier[]
  total: number
}

export const createGetSuppliersOptions = (params: Params, options?: CustomQueryOptions<Result>) => {
  const normalizedName = params.name?.trim() || ''

  return queryOptions({
    ...options,
    queryKey: ['suppliers', { search: normalizedName, page: params.page, limit: params.limit }],
    queryFn: async (): Promise<Result> => {
      const query = { name: normalizedName ?? '', page: params.page, limit: params.limit }
      const response: AxiosResponse<Result> = await axios.get('http://localhost:3000/suppliers', { params: query })

      return response.data
    },
    staleTime: configs.staletime
  })
}
