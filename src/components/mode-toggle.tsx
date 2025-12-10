'use client'

import { IconDeviceDesktop, IconMoon, IconSun } from '@tabler/icons-react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                    TYPES                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */

interface ModeToggleProps extends ComponentProps<typeof Button> {}
const themes = ['light', 'dark', 'system'] as const
type Theme = (typeof themes)[number]

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                  COMPONENT                                 */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
export function ModeToggle(props: ModeToggleProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className='size-10 rounded-sm' variant={props.variant ?? 'default'}>
          <Sun className='size-5 scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90' />
          <Moon className='absolute size-5 scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
          <span className='sr-only'>Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align='end'
        className='bg-background divide-y *:rounded-none *:first:rounded-t-sm *:last:rounded-b-sm'
      >
        {themes.map((theme) => (
          <ThemeSelector key={theme} theme={theme} />
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ThemeSelector({ theme }: { theme: Theme }) {
  const { setTheme } = useTheme()

  const icons: Record<Theme, ReactNode> = {
    dark: <IconMoon />,
    light: <IconSun />,
    system: <IconDeviceDesktop />
  }

  const labels: Record<Theme, string> = {
    dark: 'Dark',
    light: 'Light',
    system: 'System'
  }

  return (
    <DropdownMenuItem onClick={() => setTheme(theme)} className='flex items-center gap-2 py-2.5 [&_svg]:mt-0.5'>
      {icons[theme]}
      {labels[theme]}
    </DropdownMenuItem>
  )
}
