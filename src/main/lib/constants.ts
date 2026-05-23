import os from 'os'
import path from 'path'

// ~/.stagerio/
export const STAGERIO_DIR = path.join(os.homedir(), '.stagerio')
export const DB_PATH = path.join(STAGERIO_DIR, 'stagerio.db')

export const MAX_WORKERS = os.cpus().length - 2
export const MAX_THUMBNAIL_GENERATION = 100

// TODO: Make this user configurable
export const DEFAULT_EXPORT_DIR = path.join(STAGERIO_DIR, 'Stagerio Exports')
