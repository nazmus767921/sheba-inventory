import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

const API_ENDPOINT = process.env.NEXT_PUBLIC_API_ENDPOINT || null
const domain = `${API_ENDPOINT}/stock-bottles`

export const useBottleStock = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (params: { bottleId: string; usedMl: number; usedBy?: string; notes?: string }) => {
      queryClient.cancelQueries({
        queryKey: ['inventory']
      })
      if (!domain) throw new Error('API endpoint is not defined!')

      // Validate params
      if (!params.bottleId || params.bottleId.trim() === '') throw new Error('Invalid bottle ID')

      const response = (
        await axios.post(`${domain}/${params.bottleId}/use`, {
          usedMl: params.usedMl,
          usedBy: params.usedBy,
          notes: params.notes
        })
      ).data

      if (!response || response.success !== true) {
        throw new Error('Failed to update bottle stock!')
      }

      return response
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['inventory'] })
  })
}
