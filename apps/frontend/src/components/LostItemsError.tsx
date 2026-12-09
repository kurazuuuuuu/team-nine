import { useLostItems } from '../hooks/useLostItems'
import { Message } from './Message'

export function LostItemsError() {
  const { error } = useLostItems()
  return error ? <Message tone="error">{error}</Message> : null
}
