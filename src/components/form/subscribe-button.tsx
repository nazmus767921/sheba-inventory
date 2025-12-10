import type { ComponentProps, ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { useFormContext } from '@/features/medicine/form'

type SubscribeButtonWithLabelProps = {
  label: string
  children?: never
}

type SubscribeButtonWithoutLabelProps = {
  label?: never
  children: ReactNode
}

export type SubscribeButtonProps = Omit<ComponentProps<typeof Button>, 'children'> &
  (SubscribeButtonWithLabelProps | SubscribeButtonWithoutLabelProps)

export function SubscribeButton({ label, children, ...buttonProps }: SubscribeButtonProps) {
  const form = useFormContext()
  return (
    <form.Subscribe selector={(state) => state.isSubmitting}>
      {(isSubmitting) => (
        <Button {...buttonProps} type='submit' disabled={isSubmitting} asChild={!!children}>
          {children || label}
        </Button>
      )}
    </form.Subscribe>
  )
}
