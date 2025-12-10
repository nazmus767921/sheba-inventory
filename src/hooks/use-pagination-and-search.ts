import usePagination from '@/hooks/use-pagination'
import useQuerySearch from '@/hooks/use-query-search'

/**
 *
 *  defaults: `limit: 50`
 *
 */
const usePaginationSearch = (props: { initialLimit?: number } = { initialLimit: 50 }) => {
  const { query } = useQuerySearch()
  const { page, limit } = usePagination({
    initialLimit: props.initialLimit
  })

  return {
    query,
    page,
    limit
  }
}

export default usePaginationSearch
