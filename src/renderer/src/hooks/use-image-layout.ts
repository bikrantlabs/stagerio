import { useEditorStore } from '@renderer/store/editor/editor.store'
import { useMemo } from 'react'

interface ImageDimensions {
  width: number
  height: number
}

interface ContainerSize {
  width: number
  height: number
}

interface ImageLayout {
  stageWidth: number
  stageHeight: number
  imageWidth: number
  imageHeight: number
  offsetX: number
  offsetY: number
  scale: number
}

const EMPTY_LAYOUT: ImageLayout = {
  stageWidth: 0,
  stageHeight: 0,
  imageWidth: 0,
  imageHeight: 0,
  offsetX: 0,
  offsetY: 0,
  scale: 1
}

export function useImageLayout(
  image: ImageDimensions | null,
  container: ContainerSize
): ImageLayout {
  const PADDING = useEditorStore((state) => state.padding)
  console.log('Padding changes', PADDING)
  return useMemo(() => {
    if (!image || container.width === 0 || container.height === 0) return EMPTY_LAYOUT

    const maxW = container.width - PADDING * 2
    const maxH = container.height - PADDING * 2
    const scale = Math.min(1, maxW / image.width, maxH / image.height) * 0.8

    const imageWidth = image.width * scale
    const imageHeight = image.height * scale
    const stageWidth = container.width
    const stageHeight = container.height

    return {
      stageWidth,
      stageHeight,
      imageWidth,
      imageHeight,
      offsetX: (stageWidth - imageWidth) / 2,
      offsetY: (stageHeight - imageHeight) / 2,
      scale
    }
  }, [image, container, PADDING])
}
