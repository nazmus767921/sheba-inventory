import {
  IconActivity,
  IconBottle,
  IconBottleOff,
  IconDots,
  IconEdit,
  IconEye,
  IconInfoTriangle,
  IconReport,
  IconTrash,
  IconUsersGroup,
  type ReactNode
} from '@tabler/icons-react'
import { notFound } from 'next/navigation'
import type { ComponentProps } from 'react'
import { getVariantDetailsAction } from '@/actions/medicine.action'
import AdminPageHeader from '@/components/admin-page-header'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { Card } from '@/features/medicine/components/card'
import { ConfirmDialog } from '@/features/medicine/components/confirm-dialog'
import { ListItem } from '@/features/medicine/components/list-item'
import { formatDate } from '@/lib/helpers'
import { cn } from '@/lib/utils'
import type { VariantsWithSuppliers } from '@/types/backend'

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                    TYPES                                   */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */

/* --------------------------------- Helpers -------------------------------- */

const getSuppliersOfVariant = (variant: VariantsWithSuppliers) =>
  variant.stockBySupplier.map((stock) => ({
    id: stock.supplierId,
    supplierCode: stock.supplierCode,
    supplierName: stock.supplierName
  }))

/* -------------------------------------------------------------------------- */
/*                                  COMPONENT                                 */
/* -------------------------------------------------------------------------- */

export default async function VariantDetailsPage({
  params
}: {
  params: Promise<{
    medicineId: string
    variantId: string
  }>
}) {
  // const params = useParams();
  const { medicineId, variantId } = await params

  if (!medicineId || !variantId) {
    notFound()
  }

  const response = await getVariantDetailsAction({ variantId, medicineId })

  if (!response.success) return <div className='text-destructive fill-size p-6 text-center'>Something went wrong!</div>

  const variant = response.data

  // const variant = variantsWithStocksResponseData.rows[0];
  const suppliers: Supplier[] = getSuppliersOfVariant(variant)

  return (
    <section className='section'>
      <div className='mt-6 flex flex-wrap gap-4'>
        <div className='@container flex-[1_0_var(--container-xs)]'>
          <div className='flex flex-col gap-2 @md:flex-row'>
            <BasicInfo variant={variant} />
            <div className='@md:basis-0'>
              <Actions className='@md:flex-col' />
            </div>
          </div>
        </div>

        <div className='flex flex-[1_0_var(--container-xs)] flex-col gap-4'>
          <SuppliersList suppliers={suppliers} />
          <UsageLogs usageLogs={usageLogs} variant={variant} />
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/*                                SUBCOMPONENTS                               */
/* -------------------------------------------------------------------------- */

interface UsageLog {
  id: string
  variantId: string
  supplierId: string
  usedMl: number
  createdAt: string
  updatedAt: string
}

const usageLogs: UsageLog[] = [
  {
    id: '1',
    variantId: 'c8yucdxfbsmwafyg6yzr3iv5',
    supplierId: 'y8iksifbw2gpzssgx0fzhyew',
    usedMl: 30,
    createdAt: '2025-11-18T13:16:02.398Z',
    updatedAt: '2025-11-29T13:18:02.398Z'
  },
  {
    id: '2',
    variantId: 'c8yucdxfbsmwafyg6yzr3iv5',
    supplierId: 'y8iksifbw2gpzssgx0fzhyew',
    usedMl: 30,
    createdAt: '2025-11-14T13:11:02.398Z',
    updatedAt: '2025-11-14T13:11:02.398Z'
  },
  {
    id: '3',
    variantId: 'c8yucdxfbsmwafyg6yzr3iv5',
    supplierId: 'muleu44orie31pjao4ihxvfb',
    usedMl: 30,
    createdAt: '2025-11-08T13:12:02.398Z',
    updatedAt: '2025-11-20T13:18:02.398Z'
  },
  {
    id: '4',
    variantId: 'c8yucdxfbsmwafyg6yzr3iv5',
    supplierId: 'muleu44orie31pjao4ihxvfb',
    usedMl: 30,
    createdAt: '2025-11-24T13:14:02.398Z',
    updatedAt: '2025-11-28T13:16:02.398Z'
  }
]

interface UsageLogsProps {
  usageLogs: UsageLog[]
  variant: VariantsWithSuppliers
}

interface Supplier {
  id: string
  supplierCode: string | null
  supplierName: string
}

function UsageLogs({ usageLogs, variant }: UsageLogsProps) {
  const suppliers: Supplier[] = getSuppliersOfVariant(variant)

  const SupplierTextWithTooltip = (supplier: Supplier) => (
    <Tooltip>
      <TooltipTrigger className='uppercase underline'>{supplier.supplierCode}</TooltipTrigger>
      <TooltipContent>
        <p>{supplier.supplierName}</p>
      </TooltipContent>
    </Tooltip>
  )

  return (
    <Card
      title={
        <>
          <IconBottle className='size-5' />
          Recent Usage
        </>
      }
      action={
        <Button variant='ghost' size='sm' className='text-muted-foreground'>
          See all
        </Button>
      }
    >
      {usageLogs.map((log) => {
        const supplier = suppliers.find((s) => s.id === log.supplierId)

        if (!supplier) return null

        return (
          <ListItem key={`${log.id}-${log.variantId}-${log.supplierId}`} className='pr-3 pl-4'>
            {/* log text */}
            <span>
              - {`Used ${log.usedMl} from`} <SupplierTextWithTooltip {...supplier} />
            </span>
            {/* timestamp */}
            <span className='text-xs text-current/40 dark:text-current/30'>{formatDate(log.createdAt)}</span>
            {/* NOTE: should include time */}
          </ListItem>
        )
      })}
    </Card>
  )
}

interface BasicInfoProps {
  variant: VariantsWithSuppliers
}

function BasicInfo(props: BasicInfoProps) {
  const variant = props.variant

  const title = (
    <div className='flex gap-2'>
      <span className='uppercase'>{variant.name}</span>
      {variant.isActive && <Badge className='rounded bg-green-400 text-green-950'>Active</Badge>}
    </div>
  )

  return (
    <Card>
      <div
        className={cn(
          'flex flex-col',
          '*:not-first:text-muted-foreground pb-4 *:not-first:px-4 *:not-first:text-sm' // control children styles
        )}
      >
        <AdminPageHeader title={title} description={variant.description ?? null} />
        <div className='flex flex-col gap-px'>
          <span>Potency: {variant.potency}</span>
          {variant.lowStock && (
            <span className='space-x-1'>
              <span>Stock:</span> <span className='rounded-sm bg-red-400 px-1 pt-px pb-[2px] text-red-950'>Low</span>
            </span>
          )}
          {variant.createdAt && <span>Created At: {formatDate(variant.createdAt)}</span>}
          {variant.updatedAt && <span>Updated At: {formatDate(variant.updatedAt)}</span>}
          <span className='text-red-200/30'>Low Threshold: include in backend response </span>
        </div>
      </div>
    </Card>
  )
}

interface ActionsProps {
  className?: string
}

function Actions(props: ActionsProps) {
  const deleteButton = (
    <ConfirmDialog
      title={
        <span className='flex items-center justify-center gap-1'>
          <IconInfoTriangle className='-mb-px size-5' />
          Are you Sure?
        </span>
      }
      description="This will delete the variant permenantly with all it's associates."
      confirmButtonVariant={'destructive'}
    >
      <Button variant='destructive' className='w-full'>
        <IconTrash /> Delete
      </Button>
    </ConfirmDialog>
  )

  const disableButton = (
    <ConfirmDialog
      title={
        <span className='flex items-center justify-center gap-1'>
          <IconInfoTriangle className='-mb-px size-5' />
          Are you Sure?
        </span>
      }
      description="This will delete the variant permenantly with all it's associates."
      confirmButtonVariant={'destructive'}
    >
      <Button variant='outline' className='w-full'>
        <IconBottleOff /> Disable
      </Button>
    </ConfirmDialog>
  )

  const criticalDropdown = (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ActionButton variant='default' icon={<IconDots />} text='More' />
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuLabel>More Actions</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup className='flex flex-col gap-2'>
          <DropdownMenuItem asChild>{disableButton}</DropdownMenuItem>
          <DropdownMenuItem asChild>{deleteButton}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  const buttons = [
    <ActionButton key={'activity-button'} variant='outline' icon={<IconActivity />} text='Activity' />,
    <ActionButton key={'get-report-button'} icon={<IconReport />} text='Get Report' />,
    <ActionButton key={'edit-variant-button'} variant='outline' icon={<IconEdit />} text='Edit' />,
    criticalDropdown
  ]
  return (
    <Card>
      <div className={cn('flex items-center justify-between px-4 py-3', props.className)}>
        {buttons.map((b) => (
          <span key={b.key}>
            {b} <div className='bg-muted-foreground/20 h-8 w-px last-of-type:hidden' />
          </span>
        ))}
      </div>
    </Card>
  )
}

interface ActionButtonProps extends ComponentProps<typeof Button> {
  icon: ReactNode
  text: string
}

function ActionButton(props: ActionButtonProps) {
  const { icon, text, ...buttonProps } = props

  return (
    <div className='flex flex-col items-center gap-0.5 text-center'>
      <Button {...buttonProps} variant={buttonProps.variant ?? 'secondary'} size={buttonProps.size ?? 'icon-lg'}>
        {icon}
      </Button>
      <span className='text-muted-foreground truncate text-xs'>{text}</span>
    </div>
  )
}

interface SuppliersListProps {
  suppliers: Supplier[]
}

function SuppliersList({ suppliers }: SuppliersListProps) {
  return (
    <Card
      title={
        <>
          <IconUsersGroup className='size-5' />
          Suppliers
        </>
      }
    >
      {suppliers.map((supplier) => (
        <ListItem key={supplier.id} className='pl-4'>
          <span className='truncate'>&#8226; {supplier.supplierName}</span>
          <Button variant='ghost' size='icon-sm'>
            <IconEye />
          </Button>
        </ListItem>
      ))}
    </Card>
  )
}
