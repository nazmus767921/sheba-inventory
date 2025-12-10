import { DropdownMenuGroup } from '@radix-ui/react-dropdown-menu'
import { IconCopy, IconEye, IconTrash } from '@tabler/icons-react'
import { useMutation } from '@tanstack/react-query'
import Link from 'next/link'
import { type ComponentProps, useCallback } from 'react'
import DataTableActionButton from '@/components/data-table-action-button'
import { DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { ConfirmDialog } from '@/features/medicine/components/confirm-dialog'
import { createDeleteMedicineVariantOptions } from '@/features/medicine/queries-n-mutations/medicine.mutation-options'
import { formatDate, toastMutation } from '@/lib/helpers'
import type { VariantsWithSuppliers } from '@/types/backend'

type InventoryVariantRowActionsProps = ComponentProps<typeof DataTableActionButton> & {
  medicineVariant: VariantsWithSuppliers
}

export function InventoryVariantRowActions({
  medicineVariant: variant,
  ...restProps
}: InventoryVariantRowActionsProps) {
  const { medicineId, id } = variant
  return (
    <DataTableActionButton {...restProps}>
      <DropdownMenuLabel>Medicine Info</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem disabled className='flex flex-col items-start'>
        {/* Last Updated */}
        <span className='text-sm'>Created At: {formatDate(variant.createdAt)}</span>
        <span className='text-sm'>Last Updated: {formatDate(variant.updatedAt)}</span>
      </DropdownMenuItem>

      <DropdownMenuSeparator />

      <DropdownMenuGroup>
        <DropdownMenuItem asChild>
          <Link href={`/medicines/${medicineId}/${id}`}>
            <IconEye className='size-5' />
            View details
          </Link>
        </DropdownMenuItem>
      </DropdownMenuGroup>

      <DropdownMenuSeparator />

      <DropdownMenuGroup>
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem
          onClick={(e) => {
            e.stopPropagation()
            navigator.clipboard.writeText(variant.id)
          }}
        >
          <IconCopy /> Copy medicine ID
          <DropdownMenuSeparator />
        </DropdownMenuItem>
        <DeleteVariantButton variant={variant} />
      </DropdownMenuGroup>
    </DataTableActionButton>
  )
}

/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */
/*                                SUBCOMPONENTS                               */
/* •••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••• */

const DeleteVariantButton = ({ variant }: { variant: InventoryVariantRowActionsProps['medicineVariant'] }) => {
  // Hooks
  const { mutate: deleteVariant } = useMutation({
    ...createDeleteMedicineVariantOptions()
  })

  // Handlers
  const handleDelete = useCallback(() => {
    toastMutation(deleteVariant, variant.id, {
      loading: 'Deleting...',
      success: `Deleted variant successfully | ID: ${variant.id}`,
      error(err) {
        return (err as Error).message
      }
    })
  }, [variant.id, deleteVariant])

  return (
    <ConfirmDialog
      title="You're going to delete the medicine variant with all it's Stocks"
      confirmButtonVariant={'destructive'}
      onConfirm={handleDelete}
    >
      <DropdownMenuItem
        variant='destructive'
        onSelect={(event) => {
          event.preventDefault() // Prevent default close behavior if any
          event.stopPropagation() // Crucial: Stop click from bubbling up
        }}
      >
        <IconTrash />
        Delete variant
      </DropdownMenuItem>
    </ConfirmDialog>
  )
}
