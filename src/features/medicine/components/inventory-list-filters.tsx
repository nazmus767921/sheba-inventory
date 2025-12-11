import Link from 'next/link'
import type { ReactNode } from 'react'
import { ScrollAreaHorizontal } from '@/components/horizontal-scroll'
import { Button } from '@/components/ui/button'
import type { Href } from '@/types'
import { useQueryState } from 'nuqs'
import { InventoryFilterQueryStr } from '../constants/shared'



type Filters = {
  queryStr: Lowercase<InventoryFilterQueryStr>
  label: string
}
const filters: Filters[] = [
  {
    queryStr: 'all',
    label: 'All'
  },
  {
    queryStr: 'low-stock',
    label: 'Low Stock'
  },
  {
    queryStr: 'expired',
    label: 'Expired'
  },
  {
    queryStr: 'most-used',
    label: 'Most Used'
  }
]

export const ListFilters = () => {
  return (
    <ScrollAreaHorizontal contentClassName='space-x-1.5' noScrollbar>
      {filters.map(({ label, queryStr }) => (
        <FilterButton key={queryStr}>{label}</FilterButton>
      ))}
    </ScrollAreaHorizontal>
  )
}

function FilterButton({ children, href, onClick }: { children: ReactNode; onClick?: () => void; href?: Href }) {

  if (href) {
    return (
      <Button variant={'secondary'} size={'sm'} className='rounded-sm px-4 py-5 text-sm' onClick={onClick} asChild>
        <Link href={href}>{children}</Link>
      </Button>
    )
  } else {
    return (
      <Button variant={'secondary'} size={'sm'} className='rounded-sm px-4 py-5 text-sm' onClick={onClick}>
        {children}
      </Button>
    )
  }
}
