import { cva, type VariantProps } from 'class-variance-authority'
import { MoreHorizontal } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const buttonStyle = cva('h-8 w-8 p-0 ease-in-out focus-visible:border-0 focus-visible:ring-0', {
  variants: {
    variant: {
      normal: '',
      default: 'opacity-10 hover:opacity-100'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

type DataTableActionButtonProps = Omit<ComponentProps<typeof Button>, 'variant'> & VariantProps<typeof buttonStyle>

export default function DataTableActionButton(props: DataTableActionButtonProps) {
  return (
    <div className='flex w-full flex-1 justify-end'>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='ghost'
            size={'icon'}
            className={cn(buttonStyle({ variant: props.variant, className: props.className }))}
          >
            <span className='sr-only'>Open menu</span>
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end'>{props.children}</DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
