import type { CreateItemInput, Item, UpdateItemInput, VerificationLevel } from './item-schema'

const itemColumns = [
  'id',
  'name',
  'category_id',
  'found_on',
  'found_area',
  'found_detail',
  'description',
  'storage_place',
  'pickup_requirements',
  'image_key',
  'verification_level',
  'status',
  'retention_until',
  'retention_note',
  'created_at',
  'updated_at',
  'created_by',
  'updated_by',
].join(', ')

const nowMillis = "CAST(unixepoch('subsecond') * 1000 AS INTEGER)"

const updatableColumns = [
  'name',
  'category_id',
  'found_on',
  'found_area',
  'found_detail',
  'description',
  'storage_place',
  'pickup_requirements',
  'image_key',
  'verification_level',
  'retention_until',
  'retention_note',
] as const satisfies readonly (keyof Item)[]

type ItemChanges = Partial<Pick<Item, (typeof updatableColumns)[number]>>

export type Category = {
  id: string
  verification_level: VerificationLevel | null
}

export type DeleteItemResult =
  | { status: 'deleted'; imageKey: string | null }
  | { status: 'not_found' }
  | { status: 'has_claims' }

export function createItemRepository(db: D1Database) {
  return {
    findCategory(id: string) {
      return db.prepare('SELECT id, verification_level FROM categories WHERE id = ?').bind(id).first<Category>()
    },

    async listStored() {
      const { results } = await db
        .prepare(`SELECT ${itemColumns} FROM items WHERE status = 'stored' AND deleted_at IS NULL ORDER BY created_at DESC`)
        .all<Item>()
      return results
    },

    find(id: string) {
      return db.prepare(`SELECT ${itemColumns} FROM items WHERE id = ? AND deleted_at IS NULL`).bind(id).first<Item>()
    },

    async create(input: CreateItemInput, verificationLevel: VerificationLevel) {
      const item = await db
        .prepare(
          `INSERT INTO items (
            id, name, category_id, found_on, found_area, found_detail, description, storage_place,
            pickup_requirements, image_key, verification_level, retention_until, retention_note
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          RETURNING ${itemColumns}`,
        )
        .bind(
          crypto.randomUUID(),
          input.name,
          input.category_id,
          input.found_on,
          input.found_area,
          input.found_detail ?? null,
          input.description ?? null,
          input.storage_place ?? null,
          input.pickup_requirements ?? null,
          input.image_key ?? null,
          verificationLevel,
          input.retention_until ?? null,
          input.retention_note ?? null,
        )
        .first<Item>()
      if (!item) throw new Error('登録した落とし物を読み戻せませんでした')
      return item
    },

    update(id: string, changes: ItemChanges) {
      const columns = updatableColumns.filter((column) => changes[column] !== undefined)
      const assignments = [
        ...columns.map((column) => `${column} = ?`),
        `updated_at = ${nowMillis}`,
      ]
      return db
        .prepare(`UPDATE items SET ${assignments.join(', ')} WHERE id = ? AND deleted_at IS NULL RETURNING ${itemColumns}`)
        .bind(...columns.map((column) => changes[column]), id)
        .first<Item>()
    },

    async delete(id: string): Promise<DeleteItemResult> {
      const deleted = await db
        .prepare(
          `UPDATE items SET deleted_at = ${nowMillis}, updated_at = ${nowMillis}
          WHERE id = ? AND deleted_at IS NULL AND NOT EXISTS (SELECT 1 FROM claims WHERE item_id = items.id)
          RETURNING image_key`,
        )
        .bind(id)
        .first<{ image_key: string | null }>()
      if (deleted) return { status: 'deleted', imageKey: deleted.image_key }

      const remaining = await db.prepare('SELECT 1 FROM items WHERE id = ? AND deleted_at IS NULL').bind(id).first()
      return remaining ? { status: 'has_claims' } : { status: 'not_found' }
    },
  }
}

export function toItemChanges(input: UpdateItemInput, verificationLevel: VerificationLevel): ItemChanges {
  return {
    name: input.name,
    category_id: input.category_id,
    found_on: input.found_on,
    found_area: input.found_area,
    found_detail: input.found_detail,
    description: input.description,
    storage_place: input.storage_place,
    pickup_requirements: input.pickup_requirements,
    image_key: input.image_key,
    verification_level: verificationLevel,
    retention_until: input.retention_until,
    retention_note: input.retention_note,
  }
}
