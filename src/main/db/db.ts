import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'

import { DB_PATH, STAGERIO_DIR } from '@lib/constants'
import fs from 'fs'
import * as schema from './schema'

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
