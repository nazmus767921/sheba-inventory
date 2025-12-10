import { cva, type VariantProps } from 'class-variance-authority'
import type React from 'react'
import type { CSSProperties } from 'react'
import { Badge as ShadCnBadge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface Props {
  bgColor?: string
}

const badgeVariants = cva('rounded-sm gap-0.5 font-medium', {
  variants: {
    variant: {
      default: 'bg-primary text-primary-foreground',
      custom: 'bg-[var(--chip-badge-bg-color)]'
    }
  },
  defaultVariants: {
    variant: 'default'
  }
})

export function Badge({
  variant,
  className,
  bgColor,
  children
}: VariantProps<typeof badgeVariants> & Props & Omit<React.ComponentProps<typeof ShadCnBadge>, 'variant'>) {
  return (
    <ShadCnBadge
      className={cn(badgeVariants({ variant, className }))}
      style={
        {
          '--chip-badge-bg-color': bgColor
        } as CSSProperties
      }
    >
      {children}
    </ShadCnBadge>
  )
}
