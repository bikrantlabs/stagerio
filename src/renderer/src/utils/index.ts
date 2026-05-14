import clsx, { ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export const cn = (...args: ClassValue[]): string => {
  return twMerge(clsx(...args))
}
export function toFileUrl(filePath: string): string {
  return `app-image://${encodeURIComponent(filePath)}`
}
