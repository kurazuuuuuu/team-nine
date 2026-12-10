import { isRegisteredItem, type RegisteredItem } from './lostItem'
import { mockLostItems } from './mockLostItems'

const storageKey = 'campus-lost-items'
const mockItemIds = new Set(mockLostItems.map((item) => item.id))

export function loadLostItems(): RegisteredItem[] {
  const savedItems = window.localStorage.getItem(storageKey)
  if (!savedItems) return []

  const parsedItems: unknown = JSON.parse(savedItems)
  if (!Array.isArray(parsedItems) || !parsedItems.every(isRegisteredItem)) {
    throw new Error('保存データの形式が正しくありません。')
  }
  const realItems = parsedItems.filter((lostItem) => !mockItemIds.has(lostItem.id))
  if (realItems.length !== parsedItems.length) saveLostItems(realItems)
  return realItems.map((lostItem) => ({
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
