import { IconCirclePlusFilled, IconDatabaseExclamation } from '@tabler/icons-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem
} from '@/components/ui/sidebar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import type { NavItem } from '@/types'

/* -------------------------------------------------------------------------- */
/*                               SHARED TYPINGS                               */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*                                  COMPONENT                                 */
/* -------------------------------------------------------------------------- */
interface NavMainProps {
  items: NavItem[]
}

export function NavMain({ items }: NavMainProps) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className='flex flex-col gap-2'>
        <SidebarMenu>
          <SidebarMenuItem className='flex items-center gap-2'>
            <TopButtons />
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          <MenuList items={items} />
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

/* -------------------------------------------------------------------------- */
/*                                SUBCOMPONENTS                               */
/* -------------------------------------------------------------------------- */
function TopButtons() {
  return (
    <>
      <SidebarMenuButton
        asChild
        tooltip='Quick Create'
        className='bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground active:bg-primary/90 active:text-primary-foreground min-w-8 py-5 duration-200 ease-linear'
      >
        <Link href='/medicines/create'>
          <IconCirclePlusFilled />
          <span>Add Medicine</span>
        </Link>
      </SidebarMenuButton>
      <Tooltip disableHoverableContent delayDuration={700}>
        <TooltipTrigger asChild>
          <Button size='icon-lg' className='group-data-[collapsible=icon]:opacity-0' variant='outline'>
            <IconDatabaseExclamation />
            <span className='sr-only'>Low stock</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>Get low stock reports</p>
        </TooltipContent>
      </Tooltip>
    </>
  )
}

interface MenuListProps extends NavMainProps {}

function MenuList(props: MenuListProps) {
  return props.items.map((item) => (
    <SidebarMenuItem key={item.title}>
      <SidebarMenuButton tooltip={item.title} asChild variant='outline'>
        <Link href={item.url} className='py-5'>
          {item.icon && <item.icon />}
          <span>{item.title}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  ))
}
