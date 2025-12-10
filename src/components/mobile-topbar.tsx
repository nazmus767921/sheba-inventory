import { ActionButton } from '@/components/action-button'
import { ModeToggle } from '@/components/mode-toggle'
import { PageTitle } from '@/components/page-title'
import { cn } from '@/lib/utils'

type MobileTopbarProps = {
  className?: string
}

export const MobileTopbar = (props: MobileTopbarProps) => {
  return (
    <div
      className={cn(
        'bg-background flex w-full place-items-center justify-between border-b px-3 pt-8 pb-2',
        // children alignment adjustments
        '*:first:justify-self-start *:last:justify-self-end',
        props.className
      )}
    >
      <PageTitle />
      <div className='flex items-center gap-1'>
        <ActionButton text={'Add Medicine'} href='/medicines/new' />
        <ModeToggle />
      </div>
    </div>
  )
}
