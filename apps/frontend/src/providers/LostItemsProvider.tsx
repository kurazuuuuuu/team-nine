import { useState, type ReactNode } from 'react'
import { LostItemsContext } from '../hooks/useLostItems'
import type { NewLostItem, RegisteredItem } from '../lib/lostItem'
import { readDemoMode } from '../lib/demoMode'
import { loadLostItems, saveLostItems } from '../lib/lostItemStorage'
import { mockLostItems } from '../lib/mockLostItems'
import { validateLostItemDates } from '../lib/dateValidation'

type StoredItems = {
  items: RegisteredItem[]
  error: string
}

function readStoredItems(): StoredItems {
  try {
    return { items: loadLostItems(), error: '' }
  } catch (error) {
    console.error('落とし物の読み込みに失敗しました', error)
    return {
      items: [],
      error: '保存済みの落とし物を読み込めませんでした。ブラウザの保存領域を確認してください。',
    }
  }
}

export function LostItemsProvider({ children }: { children: ReactNode }) {
  const [{ items: storedItems, error }, setStoredItems] = useState(readStoredItems)
  const [isDemoMode] = useState(() => readDemoMode(window.location.search))
  const items = isDemoMode ? [...storedItems, ...mockLostItems] : storedItems

  async function addItem(newItem: NewLostItem) {
    const dateValidation = validateLostItemDates(newItem.foundDate, newItem.retentionDate)
    if (!dateValidation.valid) {
      setStoredItems((current) => ({ ...current, error: dateValidation.message }))
      return false
    }

    try {
      const updatedItems = [{ ...newItem, id: crypto.randomUUID(), registeredAt: new Date().toISOString() }, ...storedItems]
      saveLostItems(updatedItems)
      setStoredItems({ items: updatedItems, error: '' })
      return true
    } catch (error) {
      console.error('落とし物の保存に失敗しました', error)
      setStoredItems((current) => ({
        ...current,
        error: '登録内容を保存できませんでした。ブラウザの保存領域を確認して、もう一度お試しください。',
      }))
      return false
    }
  }

  return <LostItemsContext value={{ items, error, addItem }}>{children}</LostItemsContext>
}
