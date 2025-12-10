'use client'

import { isNotEmpty } from '@/lib/helpers'
import { cn } from '@/lib/utils'
import { useTopbarTitle } from '@/stores/ui.store'

type PageTitleProps = {
  className?: string
}

export const PageTitle = (props: PageTitleProps) => {
  const title = useTopbarTitle().trim()

  return (
    <span className={cn('w-[min(20ch,100%)] truncate text-2xl font-semibold capitalize', props.className)}>
      {isNotEmpty(title) && title}
    </span>
  )
}
