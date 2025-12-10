'use client'

import { IconChevronRight, IconDashboard } from '@tabler/icons-react'
import { Link, useLocation } from '@tanstack/react-router'
import { Fragment, useMemo } from 'react'
import { Breadcrumb, BreadcrumbItem, BreadcrumbList, BreadcrumbSeparator } from '@/components/ui/breadcrumb'

const skippedRoutes = ['admin', 'edit']

export default function AppBreadcrumb() {
  const location = useLocation()
  const pathname = location.pathname

  const allSegments = useMemo(() => pathname.split('/').filter(Boolean), [pathname])

  // Visible segments (for UI only)
  const visibleSegments = useMemo(
    () => allSegments.filter((segment) => !skippedRoutes.includes(segment)),
    [allSegments]
  )

  // Full cumulative paths (for correct hrefs)
  const paths = useMemo(() => {
    let current = ''
    return allSegments.map((seg) => {
      current += `/${seg}`
      return current
    })
  }, [allSegments])

  const isAdminRoute = pathname.includes('admin')

  if (visibleSegments.length === 0) return null

  return (
    <Breadcrumb className='hidden sm:flex'>
      <BreadcrumbList>
        {!isAdminRoute && (
          <BreadcrumbItem className='flex items-center gap-1'>
            <Link to={'/'} className='flex items-center gap-1 hover:underline'>
              <IconDashboard size={16} />
              Dashboard
            </Link>
          </BreadcrumbItem>
        )}

        {visibleSegments.map((segment, idx) => {
          // find its corresponding index in the full path list
          const originalIndex = allSegments.indexOf(segment)
          const href = paths[originalIndex]

          return (
            <Fragment key={idx}>
              {(isAdminRoute ? idx > 0 : true) && (
                <BreadcrumbSeparator>
                  <IconChevronRight />
                </BreadcrumbSeparator>
              )}
              <BreadcrumbItem>
                {idx === visibleSegments.length - 1 ? (
                  <span className='text-muted-foreground cursor-default font-medium capitalize'>
                    {decodeURIComponent(segment)}
                  </span>
                ) : (
                  <Link to={href} className='capitalize hover:underline'>
                    {decodeURIComponent(segment)}
                  </Link>
                )}
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}
