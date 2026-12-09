import { useState, type ReactNode } from 'react'
import { RegisterFormContext } from '../hooks/useRegisterForm'
import type { LostItem, NewLostItem } from '../lib/lostItem'

const initialValues: NewLostItem = {
  name: '',
  category: '',
  foundDate: '',
  location: '',
  details: '',
  description: '',
  contact: '',
  retentionDate: '',
  pickupRequirements: '',
  photoName: '',
  photoDataUrl: '',
}

export function RegisterFormProvider({ children }: { children: ReactNode }) {
  const [values, setValues] = useState(initialValues)

  function updateField(field: keyof LostItem, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  function setPhoto(photoName: string, photoDataUrl: string) {
    setValues((current) => ({ ...current, photoName, photoDataUrl }))
  }

  function selectPhoto(file: File | undefined) {
    if (!file) {
      setPhoto('', '')
      return
    }
    setValues((current) => ({ ...current, photoName: file.name }))
    const reader = new FileReader()
    reader.onload = () => setPhoto(file.name, typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => setPhoto('', '')
    reader.readAsDataURL(file)
  }

  function reset() {
    setValues(initialValues)
  }

  return <RegisterFormContext value={{ values, updateField, selectPhoto, reset }}>{children}</RegisterFormContext>
}
