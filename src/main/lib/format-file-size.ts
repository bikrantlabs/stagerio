export const formatFileSize = (bytes: number) => {
  // Turn bytes into MB:
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(2)} MB`
}
