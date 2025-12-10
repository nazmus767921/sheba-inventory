import { toast } from 'sonner'

export const toastSubmitted = (values: any) =>
  toast('You submitted the following values:', {
    description: (
      <pre className='bg-code text-foreground mt-2 h-[calc(90vh-2rem)] w-[calc(100vw-4.5rem)] overflow-scroll rounded-md p-4 text-sm'>
        <code>{JSON.stringify(values, null, 2)}</code>
      </pre>
    ),
    position: 'bottom-right',
    classNames: {
      content: 'flex flex-col gap-2'
    },
    style: {
      '--border-radius': 'calc(var(--radius)  + 4px)'
    } as React.CSSProperties
  })
