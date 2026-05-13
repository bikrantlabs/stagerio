import { MAX_WORKERS } from './constants'
/**
 * @param data - Data to chunkify
 * @param maxChunkSize - Max number of items per chunk.
 * If data.length <= maxChunkSize, returns a single chunk.
 * @returns Array of chunks, each containing at most `maxChunkSize` elements.
 */
export function chunkify<T>(data: T[], maxChunkSize: number): T[][] {
  if (data.length === 0) return []
  if (data.length <= maxChunkSize) return [data]

  const chunks: T[][] = []
  for (let i = 0; i < data.length; i += maxChunkSize) {
    chunks.push(data.slice(i, i + maxChunkSize))
  }
  return chunks
}

export function getWorkerCount(totalItems: number): number {
  const MIN_CHUNK_SIZE = 500 // don't spawn a worker for fewer than this
  const idealWorkers = Math.ceil(totalItems / MIN_CHUNK_SIZE)

  return Math.min(MAX_WORKERS, idealWorkers, totalItems)
}
