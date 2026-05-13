import { ImageMetadata } from '@shared/types/dto/gallery.types'
import { ArrowLeftIcon, HouseIcon } from '@phosphor-icons/react'
import { Button } from './ui/button'
import { getImage } from '@renderer/services/gallery.service'
import { navigateTo } from '@renderer/services/router'
import { useGalleryStore } from '@renderer/store'
import { useEffect, useMemo, useState } from 'react'

function toFileUrl(filePath: string): string {
  return `app-image://${encodeURIComponent(filePath)}`
}
export function ImageView({ imageId }: { imageId: number }) {
  const cachedImage = useGalleryStore((state) => state.images.find((image) => image.id === imageId))
  const [fetchedImage, setFetchedImage] = useState<ImageMetadata | null>(null)
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const image = cachedImage ?? fetchedImage
  const imageUrl = useMemo(() => (image ? toFileUrl(image.path) : ''), [image])

  useEffect(() => {
    if (cachedImage) {
      return
    }

    let ignore = false

    const loadImage = async () => {
      setLoading(true)
      setError(null)

      const response = await getImage(imageId)
      if (ignore) return

      if (response.ok && response.data) {
        setFetchedImage(response.data)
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
  }, [cachedImage, imageId])

  return (
    <div className="flex h-screen flex-col bg-background">
      <div className="flex items-center gap-2 border-b p-4">
        <Button variant="outline" onClick={() => window.history.back()}>
          <ArrowLeftIcon className="size-4" />
          Back
        </Button>
        <Button variant="outline" onClick={() => navigateTo('/')}>
          <HouseIcon className="size-4" />
          Home
        </Button>
        {image && <div className="ml-2 truncate text-sm font-medium">{image.name}</div>}
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center p-4">
        {isLoading && <div className="text-sm text-muted-foreground">Loading image...</div>}

        {!isLoading && error && <div className="text-sm text-destructive">{error}</div>}

        {!isLoading && image && (
          <div className="flex h-full w-full items-center justify-center overflow-auto rounded-md border bg-card p-4">
            <img
              src={imageUrl}
              alt={image.name}
              className="max-h-none max-w-none"
              draggable={false}
            />
          </div>
        )}
      </div>
    </div>
  )
}
