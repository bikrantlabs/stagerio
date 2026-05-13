import { ImageEntry } from '@shared/types/dto/files.types'
import { Dirent } from 'fs'
import * as fs from 'fs/promises'
import * as path from 'path'

interface Data {
  results: Omit<ImageEntry, 'folderId'>[]
  errors: { code: string; message: string }[]
}

const supportedImages = new Set(['.png', '.jpg', '.jpeg', '.gif', '.avif', '.svg', '.webp'])

const CONCURRENCY = 32

export async function scanDirectory(targetPath: string): Promise<Data> {
  const data: Data = { results: [], errors: [] }

  async function readDir(currentPath: string): Promise<void> {
    let entries: Dirent[] = []

    try {
      entries = await fs.readdir(currentPath, { withFileTypes: true })
      // eslint-disable-next-line
    } catch (error: any) {
      if (error.code === 'EPERM' || error.code === 'EACCES') {
        data.errors.push({ code: error.code, message: error.message })
        return
      }
      throw error
    }

    const filesToStat: { entry: Dirent; fullPath: string }[] = []
    const subdirs: string[] = []

    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name)

      if (entry.isDirectory()) {
        subdirs.push(fullPath)
        continue
      }
      if (!entry.isFile()) continue

      const ext = path.extname(entry.name).toLowerCase()
      if (!supportedImages.has(ext)) continue

      filesToStat.push({ entry, fullPath })
    }

    // Stat all files in this dir in one batch, outside the loop
    if (filesToStat.length > 0) {
      const stats = await Promise.all(filesToStat.map((item) => fs.stat(item.fullPath)))
      for (let i = 0; i < filesToStat.length; i++) {
        data.results.push({
          name: filesToStat[i].entry.name,
          path: filesToStat[i].fullPath,
          size: stats[i].size.toString(),
          birthDate: stats[i].birthtime
        })
      }
    }

    //  Process subdirs with bounded concurrency instead of unbounded Promise.all
    for (let i = 0; i < subdirs.length; i += CONCURRENCY) {
      await Promise.all(subdirs.slice(i, i + CONCURRENCY).map(readDir))
    }
  }

  await readDir(targetPath)
  return data
}
