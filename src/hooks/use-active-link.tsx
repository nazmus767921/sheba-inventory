'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { type IsActiveOptions, isLinkActive } from '@/lib/helpers/is-active-path'

export const useActiveLink = (options?: IsActiveOptions) => {
  const pathname = usePathname()

  const searchParams = useSearchParams()

  const searchStr = searchParams.toString() ? `?${searchParams.toString()}` : ''

  const currentPath = options?.ignoreQueryParams ? pathname : `${pathname}${searchStr}`

  return (href: string) => isLinkActive(currentPath, href, options)
}
