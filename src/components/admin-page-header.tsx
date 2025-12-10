import type { ReactNode } from 'react'
import { Item, ItemActions, ItemContent, ItemDescription, ItemTitle } from '@/components/ui/item'

type Props = {
  title?: ReactNode
  action?: ReactNode
  description?: string | null
}
function AdminPageHeader(props: Props) {
  return (
    <div className='flex w-full flex-1 items-center justify-between'>
      <Item className='flex-1'>
        <ItemContent>
          <ItemTitle className='text-2xl md:text-3xl'>{props.title}</ItemTitle>
          <ItemDescription className='text-base'>{props.description}</ItemDescription>
        </ItemContent>
        {props.action && <ItemActions>{props.action}</ItemActions>}
      </Item>
    </div>
  )
}
export default AdminPageHeader
