import { PlusIcon } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Href } from '@/types'

interface Props {
  text: string
  onClick?: () => void
  href?: Href
}

export function ActionButton(props: Props) {
  const { text, onClick, href } = props

  // 1. Define the content that is common to both the button and the link.
  const content = (
    <>
      <PlusIcon className='size-5' />
      <span className='hidden sm:flex'>{text}</span>
    </>
  )

  // 2. If href is provided, wrap the content in a Link, then wrap that in a Button (with asChild).
  if (href) {
    return (
      <Button asChild className='aspect-square h-10 w-10 sm:aspect-auto sm:w-auto'>
        <Link href={href}>{content}</Link>
      </Button>
    )
  }

  // 3. Otherwise (no href), wrap the content in a standard Button with the onClick handler.
  return <Button onClick={() => onClick?.()}>{content}</Button>
}
