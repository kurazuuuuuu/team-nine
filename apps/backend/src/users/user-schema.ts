import { z } from 'zod'

const email = z.email().max(254).transform((value) => value.toLowerCase())
const password = z.string().min(8).max(1024).regex(/^(?=.*[A-Za-z])(?=.*[0-9]).+$/, '英字と数字の両方を含めてください')

export const createUserSchema = z.strictObject({ email, password })
export const updateUserSchema = z.strictObject({ email: email.optional(), password: password.optional() })
  .refine((value) => value.email !== undefined || value.password !== undefined, '更新する項目が必要です')

export type CreateUserInput = z.output<typeof createUserSchema>
export type UpdateUserInput = z.output<typeof updateUserSchema>

export type User = {
  id: string
  email: string
  created_at: number
  updated_at: number
}
