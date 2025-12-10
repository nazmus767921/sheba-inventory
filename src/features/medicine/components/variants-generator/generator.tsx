import { TagInput } from '@/components/tags-input'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription } from '@/components/ui/field'

interface GeneratorProps {
  inputValues: string[]
  onChange: (tags: string[]) => void
  onGenerate: (tags: string[]) => void
  disabled: boolean
}

export function Generator({ onChange, onGenerate, inputValues: tags, disabled }: GeneratorProps) {
  return (
    <Field>
      <TagInput
        id='medicine-variants'
        tags={tags}
        setTags={onChange}
        onConfirm={onGenerate}
        placeholder='What potencies do this medicine have?'
        caseInsensitive
        className='not-dark:border-border'
      />
      <FieldDescription>Example: 300, 200, 200X, Q (Mother) etc.</FieldDescription>

      <Button
        type='button'
        onClick={() => onGenerate(tags)}
        disabled={disabled}
        variant={'secondary'}
        className='rounded-sm'
      >
        Generate variants
      </Button>
    </Field>
  )
}
