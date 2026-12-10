import { isValidDateValue } from './dateValidation'

export type LostItem = {
  name: string
  category: string
  foundDate: string
  location: string
  details: string
  description: string
  contact: string
  retentionDate: string
  pickupRequirements: string
}

export type NewLostItem = LostItem & {
  photoName: string
  photoDataUrl: string
}

export type RegisteredItem = NewLostItem & {
  id: string
  registeredAt?: string
}

export function isRegisteredItem(value: unknown): value is RegisteredItem {
  if (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'string' &&
    (!('registeredAt' in value) || typeof value.registeredAt === 'string') &&
    'name' in value &&
    typeof value.name === 'string' &&
    'category' in value &&
    typeof value.category === 'string' &&
    'foundDate' in value &&
    typeof value.foundDate === 'string' &&
    'location' in value &&
    typeof value.location === 'string' &&
    'details' in value &&
    typeof value.details === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'contact' in value &&
    typeof value.contact === 'string' &&
    'photoName' in value &&
    typeof value.photoName === 'string' &&
    (!('retentionDate' in value) || typeof value.retentionDate === 'string') &&
    (!('pickupRequirements' in value) || typeof value.pickupRequirements === 'string') &&
    (!('photoDataUrl' in value) || typeof value.photoDataUrl === 'string')
  ) {
    const item = value as Record<string, unknown>
    const retentionDate = typeof item.retentionDate === 'string' ? item.retentionDate : ''
    return (
      isValidDateValue(item.foundDate as string) &&
      (!retentionDate || isValidDateValue(retentionDate))
    )
  }
  return false
}
