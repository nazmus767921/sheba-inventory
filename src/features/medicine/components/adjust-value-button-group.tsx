import { IconMinus, IconPlus } from '@tabler/icons-react'
import { cva, type VariantProps } from 'class-variance-authority'
import type { PropsWithChildren } from 'react'
import { Button } from '@/components/ui/button'
import { ButtonGroup, ButtonGroupSeparator, ButtonGroupText } from '@/components/ui/button-group'
import { cn } from '@/lib/utils'

interface AdjustValueButtonGroupBaseProps {
  handleDecrease: () => void
  handleIncrease: () => void
}

const actionButtonClass = cva('ease-out-expo duration-300 cursor-pointer', {
  variants: {
    size: {
      default: 'size-10',
      lg: 'size-13'
    },
    style: {
      'semi-transparent': 'opacity-10 hover:opacity-100 text-foreground',
      normal: 'opacity-100 bg-transparent dark:bg-input/30 text-foreground border-input border'
    }
  },
  defaultVariants: {
    size: 'default',
    style: 'semi-transparent'
  }
})

const valueWrapperClass = cva('text-sm text-muted-foreground gap-0.5 flex justify-center items-center px-2', {
  variants: {
    size: {
      default: 'h-10 text-xs',
      lg: 'h-13 text-sm'
    },
    textSize: {
      xs: 'text-xs',
      sm: 'text-sm',
      normal: 'text-base'
    },
    style: {
      'semi-transparent': 'bg-input/10 text-foreground',
      normal: 'bg-transparent! dark:bg-input/30! text-foreground'
    }
  },
  defaultVariants: {
    size: 'default',
    style: 'semi-transparent'
  }
})

type ClassVariantProps = VariantProps<typeof actionButtonClass> & VariantProps<typeof valueWrapperClass>
type AdjustValueButtonGroupProps = PropsWithChildren<AdjustValueButtonGroupBaseProps> & ClassVariantProps

export function AdjustValueButtonGroup({
  handleDecrease,
  handleIncrease,
  size,
  style,
  textSize,
  children
}: AdjustValueButtonGroupProps) {
  const buttonsClassName = (className?: string) => cn(actionButtonClass({ size, style, className }))

  return (
    <ButtonGroup className='max-w-full'>
      <Button type='button' variant='secondary' size='icon' className={buttonsClassName()} onClick={handleDecrease}>
        <IconMinus className='size-4 font-bold' />
      </Button>
      <ButtonGroupSeparator className='bg-input dark:bg-input/5 mix-blend-multiply' />

      <ButtonGroupText asChild className={cn(valueWrapperClass({ size, style, textSize }))}>
        {children}
      </ButtonGroupText>

      <ButtonGroupSeparator className='bg-input dark:bg-input/5 mix-blend-multiply' />
      <Button
        type='button'
        variant='secondary'
        size='icon'
        className={buttonsClassName()}
        onClick={() => handleIncrease()}
      >
        <IconPlus className='size-4 font-bold' />
      </Button>
    </ButtonGroup>
  )
}
