'use client'

import { SearchIcon } from 'lucide-react'
import { type ChangeEventHandler, type KeyboardEventHandler, useEffect, useId, useState } from 'react'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import usePagination from '@/hooks/use-pagination'
import useQuerySearch from '@/hooks/use-query-search'

type Props = {
  id?: string
  placeholder?: string
}

export default function Search({ id: propId, placeholder }: Props) {
  const id = useId()
  const { query, setQuery, clear } = useQuerySearch()
  const [inputValue, setInputValue] = useState(query)
  const { setPage } = usePagination()

  // keep local input in sync if query changes externally
  useEffect(() => {
    setInputValue(query)
  }, [query])

  const handleChange: ChangeEventHandler<HTMLInputElement> = (e) => {
    setInputValue(e.target.value)
  }

  const triggerSearch = () => {
    const trimmed = inputValue.trim()
    if (trimmed) {
      setQuery(trimmed)
      setPage(null)
    } else {
      clear()
    }
  }

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      triggerSearch()
    }
  }

  return (
    <div className='grid w-full max-w-xs gap-6'>
      <InputGroup className=''>
        <InputGroupInput
          id={propId ?? id}
          placeholder={placeholder ?? 'Search'}
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
        <InputGroupAddon>
          <SearchIcon className='text-muted-foreground' />
        </InputGroupAddon>
        <InputGroupAddon align='inline-end'>
          <InputGroupButton variant='secondary' onClick={triggerSearch} className='rounded-sm px-4 py-5'>
            Search
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
