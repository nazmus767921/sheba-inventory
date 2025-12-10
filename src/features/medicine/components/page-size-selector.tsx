import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import usePagination from '@/hooks/use-pagination'

type PageSize = 20 | 50 | 100 | 200

type PageSizeSelectorProps = {
  defaultSize?: PageSize
  sizes?: PageSize[]
}

export function PageSizeSelector(props: PageSizeSelectorProps) {
  const sizes = props.sizes ?? [20, 50, 100, 200]

  const { limit, setLimit } = usePagination({
    initialLimit: props.defaultSize
  })

  return (
    <Select
      defaultValue={props.defaultSize?.toString()}
      value={limit.toString()}
      onValueChange={(value) => setLimit(+value)}
    >
      <div className='bg-muted/30 text-muted-foreground flex items-center gap-1 rounded px-1 py-1 shadow'>
        <span className='pr-1.5 pl-2.5 text-base'>Rows</span>
        <SelectTrigger className='bg-muted w-19.5 border-0 py-6 ps-2 shadow'>
          <SelectValue placeholder='Select page size' />
        </SelectTrigger>
      </div>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Page sizes</SelectLabel>
          {sizes.map((s) => (
            <SelectItem key={s} value={s.toFixed(0)}>
              {s}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
