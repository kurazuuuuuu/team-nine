import { createContext, useContext } from 'react'
import type { NewLostItem, RegisteredItem } from '../lib/lostItem'

export type LostItems = {
  items: RegisteredItem[]
  error: string
  addItem: (newItem: NewLostItem) => Promise<boolean>
}

export const LostItemsContext = createContext<LostItems | null>(null)

export function useLostItems() {
  const lostItems = useContext(LostItemsContext)
  if (!lostItems) throw new Error('useLostItemsはLostItemsProviderの中で使ってください。')
  return lostItems
}
