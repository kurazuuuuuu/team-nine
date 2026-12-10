import type { User } from './user-schema'

type StoredUser = User & { password_hash: string }
const columns = 'id, email, created_at, updated_at'
const nowMillis = "CAST(unixepoch('subsecond') * 1000 AS INTEGER)"

export function createUserRepository(db: D1Database) {
  return {
    findForAuthentication(email: string) {
      return db.prepare(`SELECT ${columns}, password_hash FROM users WHERE email = ?`).bind(email).first<StoredUser>()
    },

    create(email: string, passwordHash: string) {
      return db.prepare(
        `INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)
         ON CONFLICT(email) DO NOTHING RETURNING ${columns}`,
      ).bind(crypto.randomUUID(), email, passwordHash).first<User>()
    },

    update(id: string, changes: { email?: string; passwordHash?: string }) {
      const assignments: string[] = []
      const values: string[] = []
      if (changes.email !== undefined) {
        assignments.push('email = ?')
        values.push(changes.email)
      }
      if (changes.passwordHash !== undefined) {
        assignments.push('password_hash = ?')
        values.push(changes.passwordHash)
      }
      assignments.push(`updated_at = ${nowMillis}`)
      const emailAvailable = changes.email === undefined
        ? ''
        : ' AND NOT EXISTS (SELECT 1 FROM users AS existing WHERE existing.email = ? AND existing.id != users.id)'
      return db.prepare(
        `UPDATE users SET ${assignments.join(', ')} WHERE id = ?${emailAvailable} RETURNING ${columns}`,
      ).bind(...values, id, ...(changes.email === undefined ? [] : [changes.email])).first<User>()
    },

    async delete(id: string) {
      const result = await db.prepare('DELETE FROM users WHERE id = ?').bind(id).run()
      return result.meta.changes > 0
    },
  }
}
