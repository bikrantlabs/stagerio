import { getImage } from '@renderer/services/gallery.service'
import { useGalleryStore } from '@renderer/store'
import { useEditorStore } from '@renderer/store/editor/editor.store'
import { forwardRef, useEffect, useState } from 'react'
import { Canvas, type CanvasHandle } from './editor/canvas'

export const ImageView = forwardRef<CanvasHandle, { imageId: number }>(function ImageView(
  { imageId },
  ref
) {
  const cachedImage = useGalleryStore((state) => state.images.find((image) => image.id === imageId))
  const activeEditingImage = useEditorStore((state) => state.activeEditingImage)
  const setActiveEditingImage = useEditorStore((state) => state.setActiveEditingImage)

  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (cachedImage) {
      console.log('Cached image found', cachedImage)
      setActiveEditingImage(cachedImage)
      return
    }

    let ignore = false

    const loadImage = async () => {
      setLoading(true)
      setError(null)

      const response = await getImage(imageId)
      if (ignore) return

      if (response.ok && response.data) {
        setActiveEditingImage(response.data)
      } else if (response.ok) {
        setError('Image not found')
      } else {
        setError(response.error.message)
      }

      setLoading(false)
    }

    loadImage()

    return () => {
      ignore = true
    }
  }, [cachedImage, imageId, setActiveEditingImage])

  return (
    <div className="flex flex-col flex-1 min-h-0 min-w-0 p-4">
      {isLoading && <div className="text-sm text-muted-foreground">Loading image...</div>}

      {!isLoading && error && <div className="text-sm text-destructive">{error}</div>}

      {activeEditingImage && (
        <div className="relative flex flex-1 min-h-0 min-w-0 rounded-md p-4">
          <Canvas ref={ref} />
        </div>
      )}
    </div>
  )
})
