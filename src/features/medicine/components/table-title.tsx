import type { PropsWithChildren } from 'react'
import { cn } from '@/lib/utils'

interface TableTitleProps extends PropsWithChildren {
  extras?: string
  className?: string
}
export function TableTitle(props: TableTitleProps) {
  return (
    <span className={cn(props.className)}>
      {props.children}
      <span className='table-title-extra pl-1 font-medium'>{props.extras}</span>
    </span>
  )
}
