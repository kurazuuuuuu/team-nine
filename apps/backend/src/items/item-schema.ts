import { z } from 'zod'

export const verificationLevels = ['low', 'medium', 'high'] as const

export type VerificationLevel = (typeof verificationLevels)[number]

export type ItemStatus = 'stored' | 'returned' | 'disposed'

export type Item = {
  id: string
  name: string
  category_id: string
  found_on: string
  found_area: string
  found_detail: string | null
  description: string | null
  storage_place: string | null
  pickup_requirements: string | null
  image_key: string | null
  verification_level: VerificationLevel
  status: ItemStatus
  retention_until: string | null
  retention_note: string | null
  created_at: number
  updated_at: number
  created_by: string | null
  updated_by: string | null
}

const requiredText = (maxLength: number) => z.string().trim().min(1).max(maxLength)

const optionalText = (maxLength: number) =>
  z
    .string()
    .trim()
    .max(maxLength)
    .transform((value) => (value === '' ? null : value))
    .nullable()
    .optional()

const optionalDate = z
  .union([z.iso.date(), z.literal('')])
  .transform((value) => (value === '' ? null : value))
  .nullable()
  .optional()

export const createItemSchema = z.strictObject({
  name: requiredText(100),
  category_id: requiredText(50),
  found_on: z.iso.date(),
  found_area: requiredText(100),
  found_detail: optionalText(200),
  description: optionalText(1000),
  storage_place: optionalText(200),
  pickup_requirements: optionalText(1000),
  image_key: z.uuid().nullable().optional(),
  verification_level: z.enum(verificationLevels).optional(),
  retention_until: optionalDate,
  retention_note: optionalText(1000),
})

export const updateItemSchema = createItemSchema.partial()

export type CreateItemInput = z.output<typeof createItemSchema>

export type UpdateItemInput = z.output<typeof updateItemSchema>
