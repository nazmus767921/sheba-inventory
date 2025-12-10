import { IconSettings } from '@tabler/icons-react'
import { ModeToggle } from '@/components/mode-toggle'
import NavLink from '@/components/nav-link'
import { Button } from '@/components/ui/button'
import { navData } from '@/constants/nav-data'

export function NavbarDesktop() {
  return (
    <nav className='flex w-[calc(100vw-2rem)] items-center justify-center py-6'>
      <div className='shrink-0 grow basis-24'></div>
      <div className='flex grow-0 gap-2'>
        {navData.navMain.slice(0, 4).map((item) => (
          <Button key={item.title} variant={'outline'} className='border-0' asChild>
            <NavLink href={item.url} activeClassName='bg-primary! text-primary-foreground!'>
              {item.icon && <item.icon />}
              {item.title}
            </NavLink>
          </Button>
        ))}
      </div>
      <div className='flex grow basis-24 justify-end gap-2'>
        <Button variant={'secondary'} size={'icon-lg'} className='rounded-[0.75rem]'>
          <IconSettings />
        </Button>
        <ModeToggle size='icon-lg' className='hidden sm:flex' />
      </div>
    </nav>
  )
}
