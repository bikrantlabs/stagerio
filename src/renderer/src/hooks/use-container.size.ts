import { useCallback, useRef, useState } from 'react'

export function useContainerSize() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })

  const measuredRef = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    containerRef.current = node

    const { width, height } = node.getBoundingClientRect()
    if (width > 0 && height > 0) setContainerSize({ width, height })

    const observer = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect
      if (width > 0 && height > 0) setContainerSize({ width, height })
    })
    observer.observe(node)
  }, [])

  return { measuredRef, containerSize }
}
