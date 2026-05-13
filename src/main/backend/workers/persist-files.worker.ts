import { insertFiles } from '@backend/repositories/file.repo'
import { chunkify } from '@lib/chunkify'
import { ImageEntry, ImageWithMetadata } from '@shared/types/dto/files.types'
import sharp from 'sharp'

export default async function (files: ImageEntry[]) {
  const results = await Promise.all(files.map(extractMetadata))
  const chunksToPersist = chunkify(results, 999)

  console.log('Persisting Data')
  chunksToPersist.map(async (res) => await insertFiles(res))

  console.log('All data persisted')
}

async function extractMetadata(file: ImageEntry): Promise<ImageWithMetadata> {
  try {
    const image = sharp(file.path)
    const meta = await image.metadata()

    // If Sharp can't determine dimensions, treat as invalid
    if (!meta.width || !meta.height) {
      return { ...file }
    }

    return {
      ...file,
      width: meta.width,
      height: meta.height
    }
  } catch {
    // Any corrupt file, unsupported format, broken SVG, etc.
    return {
      ...file
    }
  }
}
