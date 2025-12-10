import { Button } from '@/components/ui/button'
import usePagination from '@/hooks/use-pagination'
import useQuerySearch from '@/hooks/use-query-search'

export function ClearSearch() {
  const { query, clear } = useQuerySearch()
  const { setPage } = usePagination()

  const handleClear = () => {
    clear()
    setPage(null) // go to page 1 on clear
  }

  return (
    <Button variant='secondary' onClick={handleClear} disabled={!query.trim()} className='py-6.5 whitespace-nowrap'>
      Clear
    </Button>
  )
}
