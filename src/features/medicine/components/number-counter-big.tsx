import { IconMinus, IconPlus } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface NumberCounterProps {
  label: string
  value: number
  onValueChange: () => void
  handleIncrease: () => void
  handleDecrease: () => void
}

export function NumberCounterBig(props: NumberCounterProps) {
  return (
    <div className='flex flex-col items-center'>
      <div className='flex items-center gap-2'>
        <CounterButton type='decrease' onDecrease={props.handleDecrease} />
        <Input
          placeholder=''
          type='number'
          inputMode='numeric'
          className='text-muted-foreground/90 dark:text-foreground/70 min-h-18 border-0! bg-transparent! text-center text-5xl font-semibold focus-visible:ring-0!'
          value={props.value ?? 191}
          onChange={props.onValueChange}
        />
        <CounterButton type='increase' onIncrease={props.handleIncrease} />
      </div>
      {props.label && <span className='text-muted-foreground/70 text-sm font-medium'>{props.label}</span>}
    </div>
  )
}

type CounterIncreaseProps = {
  type: 'increase'
  onIncrease: () => void
}
type CounterDecreaseProps = {
  type: 'decrease'
  onDecrease: () => void
}

type CounterButtonProps = CounterIncreaseProps | CounterDecreaseProps

function CounterButton(props: CounterButtonProps) {
  if (!props.type) throw new Error('CounterButton type is requiered')

  const icon = props.type === 'increase' ? <IconPlus /> : props.type === 'decrease' && <IconMinus />

  const handleClick = () => {
    switch (props.type) {
      case 'increase':
        props.onIncrease()
        break
      case 'decrease':
        props.onDecrease()
        break

      default:
        null
        break
    }
  }

  return (
    <Button type='button' variant={'outline'} size={'icon-sm'} onClick={handleClick}>
      {icon}
    </Button>
  )
}
