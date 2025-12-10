'use client'

import type { ComponentProps } from 'react'
import NavLink from '@/components/nav-link'
import { Button } from '@/components/ui/button'
import { navData } from '@/constants/nav-data'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'

interface MobileNavProps extends ComponentProps<'nav'> {
  items?: Required<NavItem>[]
}

export const NavMobile: React.FC<MobileNavProps> = ({ items = navData.navMain.slice(0, 4), ...props }) => {
  return (
    <nav
      className={cn(
        'bg-background border-t-border flex min-h-16 w-full items-center justify-center gap-8 border-t px-8 pt-2 pb-6',
        props.className
      )}
    >
      {items?.map((item) => {
        const url = item.url

        return (
          item.icon && (
            <Button asChild key={item.title} variant={'ghost'} className={cn('size-13')}>
              <NavLink href={url} activeClassName='bg-primary text-primary-foreground'>
                <item.icon className='size-7' />
              </NavLink>
            </Button>
          )
        )
      })}
    </nav>
  )
}
