import { IconX } from '@tabler/icons-react'
import { TagsIcon } from 'lucide-react'
import type React from 'react'
import { type KeyboardEventHandler, useCallback, useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useFieldContext } from '@/features/medicine/form'

/**
 * Props for the main TagInput component (Controlled State).
 */
interface TagsFieldProps {
  placeholder?: string
  maxTags?: number
  caseInsensitive?: boolean
  onConfirm?: (tags: string[]) => void
}

export const TagsField: React.FC<TagsFieldProps> = ({
  placeholder = 'Add tags (separate with Space or Enter)',
  maxTags = Infinity,
  caseInsensitive = false,
  onConfirm
}) => {
  const field = useFieldContext<string[]>()
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid
  const tags = field.state.value

  const [inputValue, setInputValue] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  // Function to add a tag
  const addTag = useCallback(
    (tagText: string) => {
      // 1. Normalize and trim the tag text
      const trimmedTag = caseInsensitive ? tagText.trim().toLowerCase() : tagText.trim()
      const isTagExist = tags.some((tag) => (caseInsensitive ? tag.toLowerCase() : tag) === trimmedTag)

      // 2. Add the tag if valid and not a duplicate
      if (trimmedTag && tags.length < maxTags && !isTagExist) {
        field.handleChange([...tags, trimmedTag])
      }
    },
    [tags, maxTags, caseInsensitive, field.handleChange]
  )

  // Function to remove a tag by index
  const removeTag = useCallback(
    (indexToRemove: number) => {
      field.handleChange(tags.filter((_, index) => index !== indexToRemove))
      inputRef.current?.focus()
    },
    [tags, field.handleChange]
  )

  // --- Core Fix for Mobile ---

  /**
   * Handles input changes, specifically detecting the 'Space' character.
   * This is more reliable than `onKeyDown` for character keys on mobile IMEs.
   */
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newInputValue = e.target.value

    // If a space was just entered (meaning the value ends with a space)
    if (newInputValue.endsWith(' ')) {
      const tagText = newInputValue.trim()

      if (tagText.length > 0) {
        addTag(tagText)
        setInputValue('') // Consume the tag and reset the input
      } else {
        // Prevent continuous spaces, but allow one space if input is otherwise empty
        setInputValue(' ')
      }
    } else {
      // Normal input update
      setInputValue(newInputValue)
    }
  }

  const handleKeyDown: KeyboardEventHandler<HTMLInputElement> = (e) => {
    const key = e.key

    // 1. Action Trigger Logic (Ctrl + Enter)
    if (e.ctrlKey && key === 'Enter') {
      e.preventDefault() // Good practice to prevent form submission if it's inside a form
      onConfirm?.(tags)
      return // Exit early after handling the combination
    }

    // 2. Tag Separation Logic (Enter)
    if (key === 'Enter') {
      e.preventDefault() // Prevent Enter from submitting a form
      if (inputValue.trim().length > 0) {
        addTag(inputValue)
        setInputValue('')
      }
    }

    // NOTE: Space key logic is REMOVED from here to fix mobile issues.

    // 3. Backspace Removal Logic (Remove last tag when input is empty)
    if (key === 'Backspace' && inputValue === '' && tags.length > 0) {
      removeTag(tags.length - 1)
    }
  }

  return (
    <div className='mx-auto flex w-full max-w-xl flex-col space-y-3 font-[Inter]'>
      {/* The main container acts as the visual Input boundary */}
      <div className='border-input dark:bg-input/30 focus-within:ring-ring flex flex-wrap items-center gap-1.5 rounded-md border bg-transparent p-1 shadow-xs focus-within:ring-2 focus-within:ring-offset-2'>
        {/* Display existing tags */}
        {tags.map((tag, index) => (
          <Badge key={index} onClick={() => removeTag(index)} className='cursor-pointer rounded-sm pr-1.5 text-sm'>
            {tag}
            <IconX className='text-primary-foreground/70 ml-1 size-3.5' />
          </Badge>
        ))}

        <Field data-invalid={isInvalid}>
          {/* Input field for new tags */}
          <Input
            id={field.name}
            name={field.name}
            aria-invalid={isInvalid}
            ref={inputRef}
            type='text'
            value={field.state.value}
            // Use the new handler:
            onBlur={field.handleBlur}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={tags.length === 0 ? placeholder : 'Enter more...'}
            disabled={tags.length >= maxTags}
            // Override the standard Input styling to make it blend with the container
            className='m-0 h-8 flex-1 basis-[8rem] border-none bg-transparent! px-1 py-1 text-sm shadow-none focus-visible:ring-0 focus-visible:ring-offset-0'
          />
        </Field>
      </div>

      {/* Helper text/metadata */}
      {tags.length >= maxTags && (
        <p className='text-destructive text-sm font-medium'>Maximum of {maxTags} tags reached.</p>
      )}
      <p className='text-muted-foreground flex items-center text-sm'>
        <TagsIcon className='mr-1 h-4 w-4' />
        Current tags:{' '}
        <span className='flex gap-1'>
          <span className='text-primary ml-1 font-medium'>{tags.length}</span>
          <span> / </span>
          {maxTags === Infinity ? 'Unlimited' : maxTags}
        </span>
      </p>
    </div>
  )
}
