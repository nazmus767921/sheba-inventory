import { IconEdit } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { ListItem } from '@/features/medicine/components/list-item'
import type { Bottle as BottleData } from '@/features/medicine/types'
import { cn } from '@/lib/utils'

type BottleProps = {
  className?: string
  bottle: BottleData
  onEdit: (bottleId: string) => void
}

export const Bottle = (props: BottleProps) => {
  const bottle = props.bottle
  return (
    <ListItem variant={'normal'}>
      <div className={cn('*:last:justify-self-end', props.className)}>
        <span className='w-[8ch] truncate'>{bottle.supplierCode}</span>
        <span>{bottle.totalBottles}</span>
        <span>{bottle.bottleSize}mL</span>
        <span>{bottle.totalRemaining}mL</span>
        <Button type='button' size={'icon-sm'} variant={'ghost'} onClick={() => props.onEdit('1')}>
          <IconEdit />
        </Button>
      </div>
    </ListItem>
  )
}
