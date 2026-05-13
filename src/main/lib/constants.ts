import os from 'os'
import path from 'path'

// ~/.stagerio/
export const STAGERIO_DIR = path.join(os.homedir(), '.stagerio')
export const DB_PATH = path.join(STAGERIO_DIR, 'stagerio.db')

// Migrations:
// export const MIGRATIONS_PATH = app.isPackaged
//   ? path.join(process.resourcesPath, 'migrations')
//   : path.join(__dirname, '../../migrations')

export const MIGRATIONS_PATH = path.join(__dirname, '../../migrations')

export const MAX_WORKERS = os.cpus().length - 2
export const MAX_THUMBNAIL_GENERATION = 100
