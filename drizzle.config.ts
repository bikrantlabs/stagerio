import { defineConfig } from 'drizzle-kit'
import fs from 'fs'
import os from 'os'
import path from 'path'

const userHome = os.homedir()

const dbDir = path.join(userHome, '.stagerio')
const dbPath = path.join(dbDir, 'stagerio.db')

if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true })
}

export default defineConfig({
  schema: './src/main/db/schema.ts',
  out: './migrations',
  dialect: 'sqlite',
  dbCredentials: {
    url: dbPath
  },
  verbose: true,
  strict: true
})
