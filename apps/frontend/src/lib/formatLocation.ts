import type { LostItem } from './lostItem'

export function formatLocation({ location, details }: LostItem) {
  return details ? `${location} / ${details}` : location
}
