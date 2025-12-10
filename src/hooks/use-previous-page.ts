'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'

export const usePreviousPage = () => {
  const pathname = usePathname()

  const navigate = useRouter()

  const handleBackwardNavigation = useCallback(() => {
    const previousPaths = pathname.split('/')

    const parentPaths = previousPaths.slice(0, -1)

    let newPath = parentPaths.join('/')

    if (newPath === '' && pathname !== '/') {
      newPath = '/'
    }

    if (newPath !== pathname) {
      navigate.replace(newPath)
    }
  }, [navigate, pathname])

  return { returnToPreviousPage: handleBackwardNavigation }
}
