'use client'

import { useStore } from '@tanstack/react-form'
import { Card } from '@/features/medicine/components/card'
import { Generator } from '@/features/medicine/components/variants-generator/generator'
import { VariantsList } from '@/features/medicine/components/variants-generator/variants-list'
import { withForm } from '@/features/medicine/form'
import { medicineVariantFormDefaults } from '@/features/medicine/form/medicine-form.defaults'
import { generateVariants } from '@/features/medicine/helpers/generate-variants'
import { useGenerateVariants } from '@/features/medicine/hooks/use-generate-variants'
import { useHasNewKeywords } from '@/features/medicine/stores/medicine-variants-generator.store'
import type { VariantFormTypeWithStateMeta } from '@/features/medicine/types'

export const MedicineVariantsSubForm = withForm({
  defaultValues: medicineVariantFormDefaults,
  render: function MedicineVariantsSubFormRender({ form }) {
    const { potencyKeywords, setPotencyKeywords } = useGenerateVariants()
    const hasNewKeywords = useHasNewKeywords()

    const variants = useStore(form.store, (state) => state.values.variants)

    const handleGenerateVariants = (
      potencyKeywords: string[],
      previousVariants: VariantFormTypeWithStateMeta[]
    ): void => {
      const generatedVariants: VariantFormTypeWithStateMeta[] = generateVariants(potencyKeywords).map((v) => ({
        meta: {
          isInitial: false
        },
        bottles: [],
        variant: { ...v }
      }))

      const existedKeywords = previousVariants.map((v) => v.variant.keyword)
      const uniqueVariants = generatedVariants.filter((v) => !existedKeywords.includes(v.variant.keyword))

      form.setFieldValue('variants', () => [...previousVariants, ...uniqueVariants])
    }

    return (
      <div className='space-y-2'>
        {/* Generator */}
        <Card
          className={{
            card: 'max-w-full bg-transparent',
            content: 'px-2 py-2 not-dark:bg-transparent'
          }}
        >
          <Generator
            inputValues={potencyKeywords}
            onChange={setPotencyKeywords}
            onGenerate={(tags) => {
              handleGenerateVariants(tags, variants)
            }}
            disabled={!hasNewKeywords}
          />
        </Card>

        {/* Generated List */}
        {variants.length > 0 && <VariantsList form={form} />}
      </div>
    )
  }
})
