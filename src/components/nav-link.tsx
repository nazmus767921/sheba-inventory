'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import type { Href } from '@/types'

type NavLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  href: Href
  activeClassName?: string
}

const NavLink = ({ href, children, activeClassName, className, ...props }: NavLinkProps) => {
  const pathname = usePathname()
  // const isActive = pathname === href; // For exact match

  // For partial match (e.g., /dashboard/settings active for /dashboard)
  if (!(typeof href === 'string')) return

  const isActive =
    pathname.startsWith(href) && (pathname.length === href.length || pathname.charAt(href.length) === '/')

  return (
    <Link
      href={href}
      data-active={isActive ? 'true' : 'false'}
      className={cn(className, { [activeClassName ?? '']: isActive })}
      {...props}
    >
      {children}
    </Link>
  )
}

export default NavLink
