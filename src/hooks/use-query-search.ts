import { parseAsString, useQueryState } from 'nuqs'
import { useCallback } from 'react'

export const useQuerySearch = () => {
  const [query, setQuery] = useQueryState('query', parseAsString.withDefault('').withOptions({ clearOnDefault: true }))

  const clear = useCallback(() => {
    setQuery('') // proper way to clear the param when using clearOnDefault
  }, [setQuery])

  return { query, setQuery, clear }
}

export default useQuerySearch
