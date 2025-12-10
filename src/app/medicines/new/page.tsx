'use client'

import { IconLayoutGridAdd, IconNote } from '@tabler/icons-react'
import { Button } from '@/components/ui/button'
// Badge import is unused and removed
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { MedicineVariantsSubForm } from '@/features/medicine/components/variants-generator/variants-sub-form'
import { useAppForm, withForm } from '@/features/medicine/form'
import {
  medicineVariantFormDefaults,
  medicineVariantsFormOptions
} from '@/features/medicine/form/medicine-form.defaults'
import { useAddMedicine } from '@/features/medicine/hooks/useAddMedicines'
import { toastMutation } from '@/lib/helpers'
import { toastSubmitted } from '@/lib/helpers/toast-submitted'

export default function NewMedicinePage() {
  const { mutate: addMedicine } = useAddMedicine()

  const form = useAppForm({
    ...medicineVariantsFormOptions,
    onSubmit: (context) => {
      toastMutation(addMedicine, context.value, {
        loading: 'Adding medicine',
        success: 'Medicine added successfully',
        error: 'Failed to add medicine',
        onSuccess: () => {
          context.formApi.reset()
          toastSubmitted(context.value)
        }
      })
    }
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
      className='flex min-h-full'
    >
      <section className='section grid min-h-full grid-cols-1 grid-rows-[1fr_auto] space-y-8 py-2 lg:py-6'>
        <FieldSet>
          {/* FORMS */}
          <div className='flex flex-wrap gap-4'>
            <FieldGroup className='relative grow basis-sm'>
              <div className='sticky top-8 flex flex-col flex-wrap gap-4'>
                {/* Name */}
                <form.AppField name='name'>
                  {(field) => (
                    <field.TextField label='Medicine Name' placeholder='e.g. Nux Vomica' required aria-required />
                  )}
                </form.AppField>

                {/* Description */}
                <Field>
                  <FieldLabel htmlFor='description'>Description</FieldLabel>
                  <Textarea id='description' className='min-h-32' />
                </Field>
              </div>
            </FieldGroup>

            {/* Variant SubForm */}
            <Field className='flex-1 basis-sm'>
              <FieldLabel htmlFor=''>Variants</FieldLabel>
              <div>
                <MedicineVariantsSubForm form={form} />
              </div>
            </Field>
          </div>
        </FieldSet>

        <div className='flex flex-col justify-end gap-2 md:flex-row'>
          <Button type='button' variant={'secondary'}>
            <IconNote /> Save as Draft
          </Button>
          <CreateMedicineButton form={form} />
        </div>
      </section>
    </form>
  )
}

const CreateMedicineButton = withForm({
  defaultValues: medicineVariantFormDefaults,
  props: {},
  render: function MedicineVariantsCreateFormSubmitButtonRender({ form }) {
    return (
      <form.AppForm>
        <form.SubscribeButton>
          <Button>
            <IconLayoutGridAdd /> Create Medicine
          </Button>
        </form.SubscribeButton>
      </form.AppForm>
    )
  }
})
