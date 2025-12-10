import { Loader } from 'lucide-react'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Spinner({ className, ...props }: React.ComponentProps<'svg'>) {
  return <Loader role='status' aria-label='Loading' className={cn('size-4 animate-spin', className)} {...props} />
}

function SpinnerCustom(props: ComponentProps<typeof Spinner>) {
  return (
    <div className='mx-auto my-auto flex h-full items-center justify-center'>
      <Spinner {...props} />
    </div>
  )
}

export { SpinnerCustom as Spinner }
