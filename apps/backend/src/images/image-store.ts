export const imageContentTypes = ['image/jpeg', 'image/png', 'image/webp'] as const

export type ImageContentType = (typeof imageContentTypes)[number]

export type StoredImage = {
  body: ReadableStream
  contentType: string
  size: number
  etag: string
}

export interface ImageStore {
  put(data: ArrayBuffer, contentType: ImageContentType): Promise<string>
  get(key: string): Promise<StoredImage | null>
  exists(key: string): Promise<boolean>
  delete(key: string): Promise<void>
}

export function isImageContentType(value: string): value is ImageContentType {
  return (imageContentTypes as readonly string[]).includes(value)
}

export function createR2ImageStore(bucket: R2Bucket): ImageStore {
  return {
    async put(data, contentType) {
      const key = crypto.randomUUID()
      await bucket.put(key, data, { httpMetadata: { contentType } })
      return key
    },
    async get(key) {
      const object = await bucket.get(key)
      if (!object) return null
      return {
        body: object.body,
        contentType: object.httpMetadata?.contentType ?? 'application/octet-stream',
        size: object.size,
        etag: object.httpEtag,
      }
    },
    async exists(key) {
      return (await bucket.head(key)) !== null
    },
    async delete(key) {
      await bucket.delete(key)
    },
  }
}
