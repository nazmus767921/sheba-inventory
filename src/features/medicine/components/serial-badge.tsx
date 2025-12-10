import type { ComponentProps } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type SerialBadgeProps = ComponentProps<typeof Badge>

export function SerialBadge(props: SerialBadgeProps) {
  return (
    <Badge {...props} variant={props.variant ?? 'outline'} className={cn('h-8.5 w-9 rounded-sm', props.className)} />
  )
}
