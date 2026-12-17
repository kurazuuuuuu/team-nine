import type { ReactNode } from 'react'
import { RegisterFormContext } from '../hooks/useRegisterForm'
import { createEmptyItemFormState, useItemFormState } from '../hooks/useItemFormState'

export function RegisterFormProvider({ children }: { children: ReactNode }) {
  const form = useItemFormState(createEmptyItemFormState)

  return (
    <RegisterFormContext
      value={{
        values: form.values,
        photoName: form.photoName,
        photoPreviewUrl: form.photoPreviewUrl,
        photoFile: form.photoFile,
        updateField: form.updateField,
        selectPhoto: form.selectPhoto,
        reset: () => form.reset(),
      }}
    >
      {children}
    </RegisterFormContext>
  )
}
