import { useState } from 'react'
import { getTodayDateValue } from '../lib/dateValidation'
import type { LostItem, RegisteredItem } from '../lib/lostItem'

export type ItemFormState = {
  values: LostItem
  photoName: string
  photoPreviewUrl: string
  photoFile: File | null
}

export function createEmptyItemFormState(): ItemFormState {
  return {
    values: {
      name: '',
      category: '',
      foundDate: getTodayDateValue(),
      location: '',
      details: '',
      description: '',
      contact: '',
      retentionDate: '',
      pickupRequirements: '',
    },
    photoName: '',
    photoPreviewUrl: '',
    photoFile: null,
  }
}

export function createItemFormStateFromItem(item: RegisteredItem): ItemFormState {
  return {
    values: {
      name: item.name,
      category: item.category,
      foundDate: item.foundDate,
      location: item.location,
      details: item.details,
      description: item.description,
      contact: item.contact,
      retentionDate: item.retentionDate,
      pickupRequirements: item.pickupRequirements,
    },
    photoName: item.photoName,
    photoPreviewUrl: item.photoDataUrl,
    photoFile: null,
  }
}

function releasePreview(url: string) {
  if (url.startsWith('blob:')) URL.revokeObjectURL(url)
}

export function useItemFormState(initialState: () => ItemFormState) {
  const [state, setState] = useState(initialState)

  function updateField(field: keyof LostItem, value: string) {
    setState((current) => ({
      ...current,
      values: { ...current.values, [field]: value },
    }))
  }

  function selectPhoto(file: File | undefined) {
    setState((current) => {
      releasePreview(current.photoPreviewUrl)
      if (!file) {
        return { ...current, photoName: '', photoPreviewUrl: '', photoFile: null }
      }
      return {
        ...current,
        photoName: file.name,
        photoPreviewUrl: URL.createObjectURL(file),
        photoFile: file,
      }
    })
  }

  function reset(nextState: ItemFormState = createEmptyItemFormState()) {
    setState((current) => {
      releasePreview(current.photoPreviewUrl)
      return nextState
    })
  }

  return { ...state, updateField, selectPhoto, reset }
}
