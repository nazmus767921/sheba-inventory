import { IconDotsVertical, IconSettings } from '@tabler/icons-react'
import Link from 'next/link'
import { NavReports } from '@/components/nav-documents'
import { NavMain } from '@/components/nav-main'
import { NavUser } from '@/components/nav-user'
import { useTheme } from '@/components/providers/theme-provider'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar
} from '@/components/ui/sidebar'
import { Switch } from '@/components/ui/switch'
import { navData } from '@/constants/nav-data'

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { isMobile } = useSidebar()
  return (
    <Sidebar collapsible='offcanvas' {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className='data-[slot=sidebar-menu-button]:p-1.5!'>
              <Link href='/'>
                <div className='max-w-6'>
                  <img
                    alt='logo'
                    src='/logo.png'
                    className='h-full max-h-full w-full max-w-full object-cover object-center'
                  />
                </div>
                <span className='text-base font-semibold'>Sheba Inventory</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navData.navMain} />
        <NavReports items={navData.reports} />
        {/* <NavSecondary items={navData.navSecondary} className="mt-auto" /> */}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu className='mt-auto'>
          <SidebarMenuItem>
            <Popover>
              <PopoverTrigger asChild>
                <SidebarMenuButton
                  size='lg'
                  className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
                >
                  <div className='flex items-center gap-2'>
                    <IconSettings size={16} />
                    Settings
                  </div>
                  <IconDotsVertical className='ml-auto size-4' />
                </SidebarMenuButton>
              </PopoverTrigger>
              <PopoverContent side={isMobile ? 'bottom' : 'right'} align='end' sideOffset={4}>
                <DarkModeSwitch />
              </PopoverContent>
            </Popover>
          </SidebarMenuItem>
        </SidebarMenu>
        <NavUser user={navData.user} />
      </SidebarFooter>
    </Sidebar>
  )
}

function DarkModeSwitch() {
  const { theme, setTheme } = useTheme()

  let selectedTheme: string

  if (theme === 'system') {
    selectedTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  } else {
    selectedTheme = theme
  }

  return (
    <div className='flex w-full items-center justify-between gap-2'>
      <Label htmlFor='dark-mode'>Dark Mode</Label>
      <Switch
        id='dark-mode'
        checked={selectedTheme === 'dark'}
        onCheckedChange={() => {
          setTheme(selectedTheme === 'light' ? 'dark' : 'light')
        }}
      />
    </div>
  )
}
