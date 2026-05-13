export function navigateTo(pathname: string) {
  window.history.pushState({}, '', pathname)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function getImageIdFromPath(pathname: string): number | null {
  const match = pathname.match(/^\/image\/(\d+)$/)
  if (!match) return null

  const imageId = Number(match[1])
  return Number.isInteger(imageId) && imageId > 0 ? imageId : null
}
