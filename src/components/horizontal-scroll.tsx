import type { PropsWithChildren } from 'react'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

export function ScrollAreaHorizontal({
  children,
  className,
  contentClassName,
  noScrollbar = false
}: PropsWithChildren<{
  noScrollbar?: boolean
  className?: string
  contentClassName?: string
}>) {
  return (
    <ScrollArea className={cn('w-md max-w-full whitespace-nowrap', className)} noScrollbar={noScrollbar}>
      <div className={cn('flex w-max pb-3', contentClassName)}>{children}</div>
      <ScrollBar orientation='horizontal' />
    </ScrollArea>
  )
}
