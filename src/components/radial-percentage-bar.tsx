import { cn } from '@/lib/utils'

type RadialPercentageBarProps = {
  percent: number
  barColor?: string
}
export default function RadialPercentageBar(props: RadialPercentageBarProps) {
  const value = !Number.isNaN(props.percent) ? (
    <>
      {props.percent.toFixed(0)} <span className='text-[0.5rem]'>%</span>
    </>
  ) : (
    <span className='text-muted-foreground text-xs'>-</span>
  )
  const innerRadius = 'rounded-sm'
  const outerRadius = 'rounded-md' // formula: (outerBoxWidth - innerBoxWidth)/2 + innerRadius
  return (
    <div
      className='relative size-12'
      role='progressbar'
      aria-valuenow={props.percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn('absolute size-12 shadow-2xl', outerRadius)}
        style={{
          background: `conic-gradient(${props.barColor ?? 'var(--color-muted-foreground)'} ${props.percent}%, var(--color-muted) 0%)`
        }}
      />
      <div
        className={cn(
          'bg-background text-foreground absolute top-1/2 left-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center text-xs font-medium',
          innerRadius
        )}
      >
        {value}
      </div>
    </div>
  )
}
