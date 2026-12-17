import { createContext, useContext } from 'react'
import type { LostItem } from '../lib/lostItem'

export type RegisterForm = {
  values: LostItem
  photoName: string
  photoPreviewUrl: string
  photoFile: File | null
  updateField: (field: keyof LostItem, value: string) => void
  selectPhoto: (file: File | undefined) => void
  reset: () => void
}

export const RegisterFormContext = createContext<RegisterForm | null>(null)

export function useRegisterForm() {
  const form = useContext(RegisterFormContext)
  if (!form) throw new Error('useRegisterFormはRegisterFormProviderの中で使ってください。')
  return form
}
