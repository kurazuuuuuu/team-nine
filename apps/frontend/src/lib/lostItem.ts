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

export type NewLostItem = LostItem

export type RegisteredItem = LostItem & {
  id: string
  imageKey: string | null
  photoName: string
  photoDataUrl: string
  registeredAt: string
}
