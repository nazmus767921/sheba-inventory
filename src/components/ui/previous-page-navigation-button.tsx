'use client'

import { IconChevronLeft } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { usePreviousPage } from '@/hooks/use-previous-page'

export const PreviousPageNavigationButton = () => {
  const { returnToPreviousPage } = usePreviousPage()

  return (
    <Button type='button' variant={'ghost'} size={'icon'} onClick={returnToPreviousPage}>
      <IconChevronLeft className='size-6' />
    </Button>
  )
}
