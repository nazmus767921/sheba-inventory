import type { Icon } from '@tabler/icons-react'
import type { Route } from 'next'

export type Href<T extends string = string> = Route<T> | URL

/* -------------------------------------------------------------------------- */
/*                                     NAV                                    */
/* -------------------------------------------------------------------------- */

export interface User {
  name: string
  email: string
  avatar: string
}

export interface NavItem {
  title: string
  url: string
  icon: Icon | undefined
}

export interface NavItemExtended extends NavItem {
  isActive: boolean
  items: NavItem[]
}

export interface NavData {
  user: User
  navMain: NavItem[]
  navClouds: NavItemExtended[]
  reports: NavItem[]
}
