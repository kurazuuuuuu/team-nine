const iterations = 600_000
const encoder = new TextEncoder()

function toBase64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes))
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0))
}

async function derive(password: string, salt: Uint8Array<ArrayBuffer>): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256)
  return new Uint8Array(bits)
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16))
  const hash = await derive(password, salt)
  return `pbkdf2_sha256$${iterations}$${toBase64(salt)}$${toBase64(hash)}`
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algorithm, count, encodedSalt, encodedHash] = stored.split('$')
  if (algorithm !== 'pbkdf2_sha256' || count !== String(iterations) || !encodedSalt || !encodedHash) return false

  try {
    const salt = fromBase64(encodedSalt)
    const expected = fromBase64(encodedHash)
    if (salt.length !== 16 || expected.length !== 32) return false
    const actual = await derive(password, salt)
    let difference = 0
    for (let index = 0; index < expected.length; index++) difference |= expected[index] ^ actual[index]
    return difference === 0
  } catch {
    return false
  }
}
