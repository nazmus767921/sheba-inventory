import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import type React from 'react'
import type { ComponentProps, ReactNode } from 'react'

interface DialogFullScreenProps extends ComponentProps<typeof Dialog> {
  trigger: ReactNode
  footer: ReactNode
  title: string
  description: string
  children: ReactNode
}

const DialogFullScreen: React.FC<DialogFullScreenProps> = ({
  children,
  trigger,
  footer,
  title,
  description,
  ...dialogProps
}) => {
  return (
    <Dialog {...dialogProps}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogPortal>
        <DialogOverlay />
        <DialogContent className='mb-8 flex h-[calc(100vh-2rem)] min-w-[calc(100vw-2rem)] flex-col justify-between gap-0 p-0'>
          <ScrollArea className='flex flex-col justify-between overflow-hidden'>
            {(title || description) && (
              <DialogHeader className='contents space-y-0 text-left'>
                {title && <DialogTitle className='px-6 pt-6'>{title}</DialogTitle>}
                {description && <DialogDescription>{description}</DialogDescription>}
              </DialogHeader>
            )}
            {children}
          </ScrollArea>

          <DialogFooter className='px-6 pb-6 sm:justify-end'>{footer}</DialogFooter>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  )
}

export default DialogFullScreen
