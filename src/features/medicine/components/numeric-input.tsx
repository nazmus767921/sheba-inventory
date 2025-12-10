'use client'

import { type ComponentProps, useRef } from 'react'
import { Input } from '@/components/ui/input'
import { AdjustValueButtonGroup } from '@/features/medicine/components/adjust-value-button-group'

type NumericInputPropsBaseProps = {
  handleDecrease: () => void
  handleIncrease: () => void
}

type NumericInputProps = Omit<ComponentProps<typeof AdjustValueButtonGroup>, 'handleDecrease' | 'handleIncrease'> &
  Omit<ComponentProps<typeof Input>, 'size' | 'style'> &
  NumericInputPropsBaseProps

export const NumericInput = ({
  value,
  type = 'number',
  inputMode = 'numeric',
  placeholder = '',
  handleDecrease,
  handleIncrease,
  onBlur,
  onChange,
  min,
  max,
  ...restProps
}: NumericInputProps) => {
  return (
    <AdjustValueButtonGroup
      {...restProps}
      handleDecrease={handleDecrease}
      handleIncrease={handleIncrease}
      style='normal'
      size='md'
    >
      <Input
        value={value}
        onBlur={onBlur}
        onChange={onChange}
        type={type}
        inputMode={inputMode}
        min={min}
        max={max}
        placeholder={placeholder}
        className='focus-visible:border-input text-center focus-visible:ring-0'
      />
    </AdjustValueButtonGroup>
  )
}
