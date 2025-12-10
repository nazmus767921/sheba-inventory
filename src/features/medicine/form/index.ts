'use client'
import { createFormHook, createFormHookContexts } from '@tanstack/react-form'
import { SubscribeButton } from '@/components/form/subscribe-button'
import { TextField } from '@/components/form/text-field'

export const { fieldContext, formContext, useFieldContext, useFormContext } = createFormHookContexts()

export const { useAppForm, withForm } = createFormHook({
  fieldComponents: {
    TextField
  },
  formComponents: {
    SubscribeButton
  },
  fieldContext,
  formContext
})
