import type { ReactNode } from '@tabler/icons-react'
import { Card as BaseCard, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface ClassNames {
  card?: string
  content?: string
}

type CardProps = {
  title?: ReactNode
  action?: ReactNode
  children: ReactNode
  className?: ClassNames
}

export function Card(props: CardProps) {
  return (
    <BaseCard className={cn('w-full gap-1 px-1 py-1', props.className?.card)}>
      {(props.title || props.action) && (
        <CardHeader className='flex items-center justify-between px-0'>
          {props.title && (
            <CardTitle className='text-primary inline-flex flex-1 items-center gap-1 px-1 py-2 text-lg font-medium'>
              {props.title}
            </CardTitle>
          )}
          {props.action && <CardAction className='shrink-0 grow-0 self-auto'>{props.action}</CardAction>}
        </CardHeader>
      )}
      {props.children && (
        <CardContent
          className={cn('bg-muted/60 flex grow flex-col gap-1 rounded-lg p-1', props.className?.content)}
          role='listbox'
        >
          {props.children}
        </CardContent>
      )}
    </BaseCard>
  )
}
