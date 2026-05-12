import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import { migrate } from 'drizzle-orm/libsql/migrator'

import { app } from 'electron'
import fs from 'fs'
import os from 'os'
import path from 'path'
import * as schema from './schema'

// ~/.stagerio/
const STAGERIO_DIR = path.join(os.homedir(), '.stagerio')
const DB_PATH = path.join(STAGERIO_DIR, 'stagerio.db')

// migrations folder
const MIGRATIONS_PATH = app.isPackaged
  ? path.join(process.resourcesPath, 'migrations')
  : path.join(__dirname, '../../migrations')

function ensureDirectories(): void {
  if (!fs.existsSync(STAGERIO_DIR)) {
    fs.mkdirSync(STAGERIO_DIR, { recursive: true })
  }
}

let _db: ReturnType<typeof drizzle<typeof schema>> | null = null

export function getDb() {
  if (_db) return _db

  ensureDirectories()

  // libsql client (local file mode)
  const client = createClient({
    url: `file:${DB_PATH}`
  })

  _db = drizzle(client, { schema })

  console.log(`[DB] Connected → ${DB_PATH}`)

  return _db
}

export async function runMigrations() {
  const db = getDb()

  await migrate(db, {
    migrationsFolder: MIGRATIONS_PATH
  })

  console.log('[DB] Migrations applied')
}

export type Db = ReturnType<typeof getDb>
