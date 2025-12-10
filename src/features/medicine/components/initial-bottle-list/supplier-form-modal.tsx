'use client'

import { IconBottle, IconBottleFilled, IconCancel, IconPlus } from '@tabler/icons-react'
import type { ComponentProps } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SupplierSelector } from '@/features/medicine/components/initial-bottle-list/supplier-selector'
import { NumberCounterBig } from '@/features/medicine/components/number-counter-big'
import { NumericInput } from '@/features/medicine/components/numeric-input'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'

interface FormModalProps extends ComponentProps<typeof Dialog> {
  name: string
}

export const FormModal = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {} as FormModalProps,
  render: function FormModalRender({ form, changeModalState, ...dialogProps }) {
    return (
      <Dialog {...dialogProps} changeModalState={changeModalState} modal>
        <DialogContent
          showCloseButton={false}
          className='mb-8 flex w-[calc(100vw-2rem)] max-w-sm flex-col justify-between gap-0 p-0'
        >
          {/* Title */}
          <DialogHeader className='border-b py-4'>
            <DialogTitle className='text-primary'>&#8226; {dialogProps.name ?? '-'} &#8226;</DialogTitle>
          </DialogHeader>

          {/* FORM */}
          <ScrollArea className='flex flex-col justify-between overflow-hidden'>
            <div className='space-y-6 px-3 pt-6'>
              {/* Supplier */}
              <SupplierSelector />

              {/* Bottle Fields */}
              <FieldGroup className='grid grid-cols-[repeat(auto-fit,minmax(6rem,1fr))] gap-2'>
                <Field>
                  <FieldLabel className='ps-1' htmlFor='variant-bottles-quantity'>
                    <IconBottle className='text-primary size-5' /> Bottles
                  </FieldLabel>
                  <NumericInput value={450} />
                </Field>

                <Field>
                  <FieldLabel className='ps-1' htmlFor='variant-bottle-size'>
                    <IconBottleFilled className='text-primary size-5' /> Bottle Size
                  </FieldLabel>
                  <NumericInput value={450} />
                </Field>
              </FieldGroup>

              {/* Total Quantity Field */}
              <Field>
                <NumberCounterBig label='Total Quantity (mL)' />
              </Field>
            </div>
          </ScrollArea>

          {/* FOOTER */}
          <DialogFooter className='mt-4 border-t px-4 pt-4 pb-6 sm:justify-end'>
            <DialogClose asChild>
              <Button variant={'outline'} onClick={() => changeModalState?.(false)}>
                <IconCancel /> Cancel
              </Button>
            </DialogClose>

            <Button variant={'default'}>
              <IconPlus />
              Add
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }
})
