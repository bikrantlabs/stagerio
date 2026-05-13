import { Image } from '@shared/types/entities'
import sharp from 'sharp'

export type GenerateThumbnailWorkerResult = {
  id: number
  data: Buffer | null
  error?: string
  height?: number
  width?: number
}

export default async function ({
  id,
  height,
  width,
  path
}: Image): Promise<GenerateThumbnailWorkerResult> {
  try {
    if (!width || !height) {
      return { id, data: null, error: 'Cannot read height and width of image' }
    }
    const image = sharp(path)

    const thumbnailWidth = Math.min(360, width)
    const thumbnailHeight = Math.max(1, Math.round((thumbnailWidth * height) / width))
    const data = await image
      .resize(thumbnailWidth, thumbnailHeight, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 70 })
      .toBuffer()
    return {
      id,
      data,
      height: thumbnailHeight,
      width: thumbnailWidth
    }
  } catch (e) {
    return { id, data: null, error: String(e) }
  }
}
