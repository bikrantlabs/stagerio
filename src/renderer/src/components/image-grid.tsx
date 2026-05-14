import { useVirtualizer } from '@tanstack/react-virtual'
import { ImageMetadata } from '@shared/types/dto/gallery.types'
import { useGalleryStore } from '@renderer/store'
import { useFolderStore } from '@renderer/store/folder.store'
import { getImageMetadata } from '@renderer/services/gallery.service'
// import { navigateTo } from '@renderer/services/router'
import {
  clearThumbnailCache,
  ensureCachedThumbnails,
  ThumbnailCacheEntry
} from '@renderer/services/thumbnail-cache'
import { useThumbnail } from '@renderer/hooks/use-thumbnail'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router'

const GAP = 12
const MIN_COLUMN_WIDTH = 220

function getImageHeight(image: ImageMetadata, columnWidth: number): number {
  if (!image.width || !image.height) return columnWidth
  return Math.max(120, Math.round((columnWidth * image.height) / image.width))
}

function useContainerWidth() {
  const [element, setElement] = useState<HTMLDivElement | null>(null)
  const [width, setWidth] = useState(0)
  const ref = useCallback((node: HTMLDivElement | null) => {
    setElement(node)
  }, [])

  useEffect(() => {
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width))
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [element])

  return { ref, element, width }
}

function getColumnLayout(width: number) {
  if (width <= 0) {
    return {
      columnCount: 1,
      columnWidth: MIN_COLUMN_WIDTH
    }
  }

  const columnCount = Math.max(1, Math.floor((width + GAP) / (MIN_COLUMN_WIDTH + GAP)))
  const columnWidth = Math.floor((width - GAP * (columnCount - 1)) / columnCount)

  return { columnCount, columnWidth }
}

const ImageTile = memo(function ImageTile({
  image,
  height
}: {
  image: ImageMetadata
  height: number
}) {
  const thumbnail = useThumbnail(image.id)

  return (
    <Link
      className="group relative block w-full overflow-hidden rounded-md border bg-card text-left shadow-sm"
      to={`/image/${image.id}`}
      style={{ height }}
      title={image.name}
    >
      <ThumbnailContent thumbnail={thumbnail} name={image.name} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent p-2 transition-opacity opacity-100">
        <div className="truncate text-xs font-medium text-white">{image.name}</div>
      </div>
    </Link>
  )
})

function ThumbnailContent({ thumbnail, name }: { thumbnail: ThumbnailCacheEntry; name: string }) {
  if (thumbnail.status === 'ready' && thumbnail.objectUrl) {
    return (
      <img
        src={thumbnail.objectUrl}
        alt={name}
        className="h-full w-full object-cover"
        loading="lazy"
        draggable={false}
      />
    )
  }

  if (thumbnail.status === 'error') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-muted p-3 text-center text-xs text-muted-foreground">
        Preview unavailable
      </div>
    )
  }

  return <div className="h-full w-full animate-pulse bg-muted" />
}

export const ImageGrid = () => {
  const images = useGalleryStore((state) => state.images)
  const isLoading = useGalleryStore((state) => state.isLoading)
  const error = useGalleryStore((state) => state.error)
  const setImages = useGalleryStore((state) => state.setImages)
  const setLoading = useGalleryStore((state) => state.setLoading)
  const setError = useGalleryStore((state) => state.setError)
  const activeFolder = useFolderStore((state) => state.activeFolder)
  const { ref, element, width } = useContainerWidth()
  const { columnCount, columnWidth } = useMemo(() => getColumnLayout(width), [width])

  const reloadImages = useCallback(async () => {
    setLoading(true)
    setError(null)
    setImages([])
    clearThumbnailCache()

    const response = await getImageMetadata(activeFolder.id)

    if (response.ok) {
      setImages(response.data)
    } else {
      setError(response.error.message)
    }

    setLoading(false)
  }, [activeFolder.id, setError, setImages, setLoading])

  useEffect(() => {
    let ignore = false

    const loadImages = async () => {
      setLoading(true)
      setError(null)
      setImages([])
      clearThumbnailCache()

      const response = await getImageMetadata(activeFolder.id)
      if (ignore) return

      if (response.ok) {
        setImages(response.data)
      } else {
        setError(response.error.message)
      }

      setLoading(false)
    }

    loadImages()

    return () => {
      ignore = true
    }
  }, [activeFolder.id, setError, setImages, setLoading])

  useEffect(() => {
    return window.api.onGalleryMetadataImported((payload) => {
      if (activeFolder.id !== 0 && activeFolder.id !== payload.folderId) return

      reloadImages().catch((e) => {
        console.error('Failed to reload imported images', e)
      })
    })
  }, [activeFolder.id, reloadImages])

  //   eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: images.length,
    getScrollElement: () => element,
    estimateSize: (index) => getImageHeight(images[index], columnWidth) + GAP,
    lanes: columnCount,
    overscan: 10
  })

  const virtualItems = virtualizer.getVirtualItems()
  const thumbnailRequestKey = virtualItems.map((item) => images[item.index]?.id).join(',')

  useEffect(() => {
    const imageIds = virtualItems
      .map((item) => images[item.index]?.id)
      .filter((imageId): imageId is number => Boolean(imageId))

    ensureCachedThumbnails(imageIds).catch((e) => {
      console.error('Failed to ensure thumbnails', e)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [thumbnailRequestKey])

  if (error) {
    return <div className="p-4 text-sm text-destructive">{error}</div>
  }

  if (!isLoading && images.length === 0) {
    return (
      <div className="flex h-[calc(100vh-73px)] items-center justify-center p-4 text-sm text-muted-foreground">
        {activeFolder.totalImages > 0 ? 'Importing images...' : 'No images found'}
      </div>
    )
  }

  return (
    <div ref={ref} className="h-[calc(100vh-73px)] overflow-auto p-4">
      <div
        className="relative"
        style={{
          height: virtualizer.getTotalSize(),
          width: '100%'
        }}
      >
        {virtualItems.map((virtualItem) => {
          const image = images[virtualItem.index]
          if (!image) return null

          const height = getImageHeight(image, columnWidth)

          return (
            <div
              key={virtualItem.key}
              className="absolute left-0 top-0"
              style={{
                width: columnWidth,
                transform: `translateX(${virtualItem.lane * (columnWidth + GAP)}px) translateY(${virtualItem.start}px)`
              }}
            >
              <ImageTile image={image} height={height} />
            </div>
          )
        })}
        {isLoading && (
          <div className="absolute inset-x-0 top-4 text-center text-sm text-muted-foreground">
            Loading images...
          </div>
        )}
      </div>
    </div>
  )
}
