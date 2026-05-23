import path from 'path'
import { getDb } from './db'
import { migrate } from 'drizzle-orm/libsql/migrator'
import { seed } from './seed'
import { app } from 'electron'
//  const MIGRATIONS_PATH = path.join(__dirname, '../../migrations')
const MIGRATIONS_PATH = app.isPackaged
  ? path.join(process.resourcesPath, 'migrations')
  : path.join(__dirname, '../../migrations')

export async function runMigrations() {
  const db = getDb()

  await migrate(db, {
    migrationsFolder: MIGRATIONS_PATH
  })

  console.log('[DB] Migrations applied')

  await seed()
}

export type Db = ReturnType<typeof getDb>
