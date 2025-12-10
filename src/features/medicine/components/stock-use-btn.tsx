import { IconBottleFilled } from '@tabler/icons-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { FileWarningIcon } from 'lucide-react'
import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupText } from '@/components/ui/button-group'
import { ConfirmDialog } from '@/features/medicine/components/confirm-dialog'
import { cn } from '@/lib/utils'

type StockUseButtonProps = ComponentProps<typeof Button> &
  VariantProps<typeof textClass> & {
    usedMl: number
  }

const textClass = cva(
  'bg-secondary/50 text-secondary-foreground border border-secondary/50 select-none min-w-24 justify-center',
  {
    variants: {
      state: {
        default: '',
        'in-use': 'opacity-10 animate-pulse',
        disabled: 'opacity-40',
        error: 'border-destructive border-r-0 bg-destructive/20 text-destructive'
      }
    },
    defaultVariants: {
      state: 'default'
    }
  }
)

const buttonClass = cva('relative px-5 size-12 cursor-pointer duration-150 ease-out-expo', {
  variants: {
    state: {
      default: '',
      'in-use': 'opacity-10 animate-pulse',
      disabled: 'opacity-40',
      error:
        "after:content-[''] after:size-2 after:rounded-full after:flex after:bg-destructive after:absolute after:-top-1 after:-right-1 border-destructive border bg-destructive/30 text-destructive"
    },
    defaultVariants: {
      state: 'default'
    }
  }
})

export function StockUseButton(props: StockUseButtonProps) {
  const { onClick, usedMl, state, children, ...restProps } = props
  const usedOz = usedMl / 30

  const styleState = state ?? 'default'

  return (
    <ButtonGroup>
      <ButtonGroupText className={cn(textClass({ state: styleState }))}>{children}</ButtonGroupText>
      <ConfirmDialog
        confirmButtonText='Use'
        onConfirm={onClick}
        title={
          <span className='flex items-center justify-center gap-1'>
            <FileWarningIcon className='size-5' />
            Confirm your action
          </span>
        }
        description={`${usedMl}mL (${usedOz}oz) will be deducted from this bottle.`}
      >
        <Button
          {...restProps}
          variant={props.variant ?? 'secondary'}
          className={cn(buttonClass({ state: styleState }), props.className)}
          disabled={props.disabled ?? false}
          aria-disabled={props.disabled ?? false}
        >
          <IconBottleFilled />
        </Button>
      </ConfirmDialog>
    </ButtonGroup>
  )
}
