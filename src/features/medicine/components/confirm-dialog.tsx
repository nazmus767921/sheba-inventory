import { IconCancel, IconChecks } from '@tabler/icons-react'
import type { ComponentProps, PropsWithChildren, ReactNode } from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type ButtonVariant = ComponentProps<typeof Button>['variant']

type ConfirmDialogProps = {
  title?: ReactNode
  description?: ReactNode
  cancelButtonText?: string
  confirmButtonText?: string
  cancelButtonVariant?: ButtonVariant
  confirmButtonVariant?: ButtonVariant
  onConfirm?: Pick<ComponentProps<typeof Button>, 'onClick'>['onClick']
  onCancel?: Pick<ComponentProps<typeof Button>, 'onClick'>['onClick']
  asChild?: boolean
} & PropsWithChildren

export function ConfirmDialog(props: ConfirmDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild={props.asChild ?? true}>{props.children}</AlertDialogTrigger>

      {/* Header */}
      <AlertDialogContent>
        {(props?.title || props?.description) && (
          <AlertDialogHeader>
            {props?.title && <AlertDialogTitle>{props.title}</AlertDialogTitle>}
            {props.description ? <AlertDialogDescription>{props.description}</AlertDialogDescription> : null}
          </AlertDialogHeader>
        )}

        {/* Actions */}
        <ComponentActions {...props} />
      </AlertDialogContent>
    </AlertDialog>
  )
}

function ComponentActions(props: ConfirmDialogProps) {
  return (
    <AlertDialogFooter className='flex flex-row'>
      <AlertDialogCancel className='flex-1' asChild>
        <Button
          variant={props.cancelButtonVariant ?? 'outline'}
          onClick={props.onCancel}
          className={cn({
            'text-destructive-foreground': props.cancelButtonVariant === 'destructive'
          })}
        >
          <IconCancel /> {props.cancelButtonText ?? 'Cancel'}
        </Button>
      </AlertDialogCancel>
      <AlertDialogAction asChild className='flex-1'>
        <Button
          variant={props.confirmButtonVariant ?? 'default'}
          onClick={props.onConfirm}
          className={cn({
            'text-destructive-foreground': props.confirmButtonVariant === 'destructive'
          })}
        >
          <IconChecks />
          {props.confirmButtonText ?? 'Confirm'}
        </Button>
      </AlertDialogAction>
    </AlertDialogFooter>
  )
}
