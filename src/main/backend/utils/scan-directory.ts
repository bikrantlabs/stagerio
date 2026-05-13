import * as fs from 'fs/promises'
import * as path from 'path'

interface FileEntry {
  name: string
  fullPath: string
}

interface Data {
  results: FileEntry[]
  errors: {
    code: string
    message: string
  }[]
}

const supportedImages = new Set(['.png', '.jpg', '.jpeg', '.gif', '.avif', '.svg', '.webp'])

export async function scanDirectory(targetPath: string): Promise<Data> {
  const data: Data = {
    results: [],
    errors: []
  }

  async function readDir(currentPath: string): Promise<void> {
    let entries

    try {
      entries = await fs.readdir(currentPath, { withFileTypes: true })
      // eslint-disable-next-line
    } catch (error: any) {
      if (error.code === 'EPERM' || error.code === 'EACCES') {
        data.errors.push({
          code: error.code,
          message: error.message
        })
        return
      }
      throw error
    }

    const subdirs: string[] = []

    for (const entry of entries) {
      const fullPath = path.join(currentPath, entry.name)

      if (entry.isDirectory()) {
        subdirs.push(fullPath)
        continue
      }

      if (!entry.isFile()) {
        continue
      }

      const ext = path.extname(entry.name).toLowerCase()

      if (!supportedImages.has(ext)) {
        continue
      }

      data.results.push({
        name: entry.name,
        fullPath
      })
    }

    await Promise.all(subdirs.map(readDir))
  }

  await readDir(targetPath)

  return data
}
