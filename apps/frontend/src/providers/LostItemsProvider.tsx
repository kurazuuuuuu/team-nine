import { useEffect, useState, type ReactNode } from 'react'
import type { ApiItem } from 'backend'
import { LostItemsContext } from '../hooks/useLostItems'
import { apiClient } from '../lib/apiClient'
import { validateLostItemDates } from '../lib/dateValidation'
import { readDemoMode } from '../lib/demoMode'
import {
  ApiRequestError,
  readApiError,
  toItemPayload,
  toRegisteredItem,
  uploadImage,
  validatePhotoFile,
} from '../lib/itemApi'
import type { NewLostItem, RegisteredItem } from '../lib/lostItem'
import { mockLostItems } from '../lib/mockLostItems'

const connectionErrorMessage = '通信に失敗しました。時間をおいてもう一度お試しください。'
const loadErrorMessage = '落とし物の一覧を読み込めませんでした。通信状況を確認して、もう一度お試しください。'

function errorMessage(error: unknown, fallback: string) {
  return error instanceof ApiRequestError ? error.message : fallback
}

async function readItemResponse(response: { ok: boolean; status: number; json(): Promise<unknown> }): Promise<RegisteredItem> {
  if (!response.ok) {
    throw new ApiRequestError(await readApiError(response))
  }
  return toRegisteredItem((await response.json()) as ApiItem)
}

export function LostItemsProvider({ children }: { children: ReactNode }) {
  const [storedItems, setStoredItems] = useState<RegisteredItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [isDemoMode] = useState(() => readDemoMode(window.location.search))
  const items = isDemoMode ? [...storedItems, ...mockLostItems] : storedItems

  useEffect(() => {
    let cancelled = false

    async function loadItems() {
      setIsLoading(true)
      try {
        const response = await apiClient.items.$get()
        if (!response.ok) throw new Error(loadErrorMessage)
        const data = await response.json()
        if (cancelled) return
        const loadedItems = 'items' in data ? data.items.map(toRegisteredItem) : []
        setStoredItems(loadedItems)
        setError('')
      } catch (loadError) {
        console.error('落とし物の読み込みに失敗しました', loadError)
        if (!cancelled) setError(loadErrorMessage)
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    }

    void loadItems()
    return () => {
      cancelled = true
    }
  }, [])

  async function addItem(newItem: NewLostItem, photoFile: File | null) {
    const dateValidation = validateLostItemDates(newItem.foundDate, newItem.retentionDate)
    if (!dateValidation.valid) {
      setError(dateValidation.message)
      return false
    }
    const photoError = photoFile ? validatePhotoFile(photoFile) : null
    if (photoError) {
      setError(photoError)
      return false
    }

    setBusy(true)
    setError('')
    try {
      const imageKey = photoFile ? await uploadImage(photoFile) : null
      const response = await apiClient.items.$post({
        json: toItemPayload(newItem, imageKey),
      })
      const created = await readItemResponse(response)
      setStoredItems((current) => [created, ...current])
      return true
    } catch (saveError) {
      console.error('落とし物の登録に失敗しました', saveError)
      setError(errorMessage(saveError, connectionErrorMessage))
      return false
    } finally {
      setBusy(false)
    }
  }

  async function updateItem(id: string, newItem: NewLostItem, photoFile: File | null) {
    const dateValidation = validateLostItemDates(newItem.foundDate, newItem.retentionDate)
    if (!dateValidation.valid) {
      setError(dateValidation.message)
      return false
    }
    const photoError = photoFile ? validatePhotoFile(photoFile) : null
    if (photoError) {
      setError(photoError)
      return false
    }

    const currentItem = storedItems.find((item) => item.id === id)
    if (!currentItem) {
      setError('対象の落とし物が見つかりませんでした。')
      return false
    }

    setBusy(true)
    setError('')
    try {
      const imageKey = photoFile ? await uploadImage(photoFile) : currentItem.imageKey
      const response = await apiClient.items[':id'].$patch({
        param: { id },
        json: toItemPayload(newItem, imageKey),
      })
      const updated = await readItemResponse(response)
      setStoredItems((current) => current.map((item) => (item.id === id ? updated : item)))
      return true
    } catch (saveError) {
      console.error('落とし物の更新に失敗しました', saveError)
      setError(errorMessage(saveError, connectionErrorMessage))
      return false
    } finally {
      setBusy(false)
    }
  }

  async function deleteItem(id: string) {
    setBusy(true)
    setError('')
    try {
      const response = await apiClient.items[':id'].$delete({ param: { id } })
      if (!response.ok) {
        throw new ApiRequestError(await readApiError(response))
      }
      setStoredItems((current) => current.filter((item) => item.id !== id))
      return true
    } catch (deleteError) {
      console.error('落とし物の削除に失敗しました', deleteError)
      setError(errorMessage(deleteError, connectionErrorMessage))
      return false
    } finally {
      setBusy(false)
    }
  }

  return (
    <LostItemsContext
      value={{ items, isLoading, busy, error, addItem, updateItem, deleteItem }}
    >
      {children}
    </LostItemsContext>
  )
}
