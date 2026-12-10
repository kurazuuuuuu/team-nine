import { isRegisteredItem, type RegisteredItem } from './lostItem'
import { mockLostItems } from './mockLostItems'

const storageKey = 'campus-lost-items'

export function loadLostItems(): RegisteredItem[] {
  const savedItems = window.localStorage.getItem(storageKey)
  if (!savedItems) return mockLostItems

  const parsedItems: unknown = JSON.parse(savedItems)
  if (!Array.isArray(parsedItems) || !parsedItems.every(isRegisteredItem)) {
    throw new Error('保存データの形式が正しくありません。')
  }
  return parsedItems.map((lostItem) => ({
    ...lostItem,
    retentionDate: lostItem.retentionDate ?? '',
    pickupRequirements: lostItem.pickupRequirements ?? '',
    photoDataUrl: lostItem.photoDataUrl ?? '',
    registeredAt: lostItem.registeredAt ?? '',
  }))
}

export function saveLostItems(items: RegisteredItem[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(items))
}
