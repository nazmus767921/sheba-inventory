import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const itemVariant = cva(
  'text-sm text-muted-foreground bg-muted pl-3 pr-1 py-1 rounded relative flex justify-between items-center gap-4 overflow-hidden',
  {
    variants: {
      variant: {
        default:
          "after:content-[''] after:flex after:bg-muted-foreground/30 after:absolute after:top-0 after:bottom-0 after:left-0 after:w-1 after:rounded-l-full",
        normal: ''
      }
    },
    defaultVariants: {
      variant: 'default'
    }
  }
)

type ListItemProps = ComponentProps<'li'> & VariantProps<typeof itemVariant>

export function ListItem({ variant, ...props }: ListItemProps) {
  return <li {...props} className={cn(itemVariant({ variant }), props.className)} />
}
