import { parseAsInteger, useQueryState } from 'nuqs'

export const usePagination = ({
  initialPage = 1,
  initialLimit = 1
}: { initialPage?: number; initialLimit?: number } = {}) => {
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(initialPage))
  const [limit, setLimit] = useQueryState('limit', parseAsInteger.withDefault(initialLimit))

  return { page, limit, setPage, setLimit }
}

export default usePagination
