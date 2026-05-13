import { ensureThumbnails } from './gallery.service'

type ThumbnailStatus = 'idle' | 'loading' | 'ready' | 'error'

export type ThumbnailCacheEntry = {
  status: ThumbnailStatus
  objectUrl?: string
  error?: string
}

const MAX_OBJECT_URLS = 1500
const cache = new Map<number, ThumbnailCacheEntry>()
const listeners = new Map<number, Set<() => void>>()
const inFlight = new Set<number>()
let cacheVersion = 0

const idleEntry: ThumbnailCacheEntry = { status: 'idle' }

function notify(imageId: number) {
  listeners.get(imageId)?.forEach((listener) => listener())
}

function setEntry(imageId: number, entry: ThumbnailCacheEntry) {
  const existing = cache.get(imageId)
  if (existing?.objectUrl && existing.objectUrl !== entry.objectUrl) {
    URL.revokeObjectURL(existing.objectUrl)
  }

  cache.delete(imageId)
  cache.set(imageId, entry)
  notify(imageId)
}

function evictIfNeeded() {
  let attempts = 0
  while (cache.size > MAX_OBJECT_URLS && attempts < cache.size) {
    attempts += 1
    const [imageId, entry] = cache.entries().next().value as [number, ThumbnailCacheEntry]
    if (entry.status === 'loading') {
      cache.delete(imageId)
      cache.set(imageId, entry)
      continue
    }

    if (entry.objectUrl) URL.revokeObjectURL(entry.objectUrl)
    cache.delete(imageId)
    notify(imageId)
  }
}

function toUint8Array(data: unknown): Uint8Array {
  if (data instanceof Uint8Array) return data
  if (data instanceof ArrayBuffer) return new Uint8Array(data)

  if (data && typeof data === 'object' && 'data' in data) {
    const bufferLike = data as { data: number[] }
    return new Uint8Array(bufferLike.data)
  }

  return new Uint8Array()
}

export function getThumbnailSnapshot(imageId: number): ThumbnailCacheEntry {
  const entry = cache.get(imageId)
  if (!entry) return idleEntry

  cache.delete(imageId)
  cache.set(imageId, entry)
  return entry
}

export function subscribeToThumbnail(imageId: number, listener: () => void) {
  const imageListeners = listeners.get(imageId) ?? new Set<() => void>()
  imageListeners.add(listener)
  listeners.set(imageId, imageListeners)

  return () => {
    imageListeners.delete(listener)
    if (imageListeners.size === 0) {
      listeners.delete(imageId)
    }
  }
}

export async function ensureCachedThumbnails(imageIds: number[]) {
  const requestVersion = cacheVersion
  const idsToLoad = Array.from(
    new Set(
      imageIds.filter((imageId) => {
        const entry = cache.get(imageId)
        return !entry && !inFlight.has(imageId)
      })
    )
  )

  if (idsToLoad.length === 0) return

  idsToLoad.forEach((imageId) => {
    inFlight.add(imageId)
    setEntry(imageId, { status: 'loading' })
  })

  const response = await ensureThumbnails(idsToLoad)

  if (requestVersion !== cacheVersion) {
    idsToLoad.forEach((imageId) => inFlight.delete(imageId))
    return
  }

  if (!response.ok) {
    idsToLoad.forEach((imageId) => {
      inFlight.delete(imageId)
      setEntry(imageId, { status: 'error', error: response.error.message })
    })
    return
  }

  const loadedIds = new Set<number>()
  response.data.forEach((thumbnail) => {
    loadedIds.add(thumbnail.imageId)
    inFlight.delete(thumbnail.imageId)

    const bytes = toUint8Array(thumbnail.data)
    if (bytes.byteLength === 0) {
      setEntry(thumbnail.imageId, { status: 'error', error: 'Empty thumbnail data' })
      return
    }

    const arrayBuffer = new ArrayBuffer(bytes.byteLength)
    new Uint8Array(arrayBuffer).set(bytes)
    const objectUrl = URL.createObjectURL(new Blob([arrayBuffer], { type: 'image/webp' }))
    setEntry(thumbnail.imageId, { status: 'ready', objectUrl })
  })

  idsToLoad.forEach((imageId) => {
    if (loadedIds.has(imageId)) return

    inFlight.delete(imageId)
    setEntry(imageId, { status: 'error', error: 'Thumbnail could not be generated' })
  })

  evictIfNeeded()
}

export function clearThumbnailCache() {
  cacheVersion += 1
  cache.forEach((entry) => {
    if (entry.objectUrl) URL.revokeObjectURL(entry.objectUrl)
  })
  cache.clear()
  inFlight.clear()
  listeners.forEach((imageListeners) => imageListeners.forEach((listener) => listener()))
}
