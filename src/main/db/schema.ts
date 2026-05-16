import { sql } from 'drizzle-orm'
import { blob, int, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const watchedFolders = sqliteTable('watchedFolders', {
  id: int().primaryKey({ autoIncrement: true }),
  folderName: text().notNull(),
  folderPath: text().notNull().unique()
})

export const images = sqliteTable('images', {
  id: int().primaryKey({ autoIncrement: true }),
  folderId: int()
    .references(() => watchedFolders.id)
    .notNull(), // relation to watchedFolders

  name: text().notNull(),
  path: text().notNull().unique(),

  height: int().notNull().default(100),
  width: int().notNull().default(100),

  size: text().notNull(),
  birthDate: text().notNull(),

  createdAt: text().default(sql`(CURRENT_TIMESTAMP)`)
})

export const thumbnails = sqliteTable('thumbnails', {
  id: int().primaryKey({ autoIncrement: true }),
  imageId: int()
    .references(() => images.id)
    .notNull()
    .unique(),
  height: int().notNull(),
  width: int().notNull(),
  data: blob('data', { mode: 'buffer' }).notNull()
})

export const effectPresets = sqliteTable('effect_presets', {
  id: int().primaryKey({ autoIncrement: true }),
  name: text().notNull()
})

export const solidBackgrounds = sqliteTable('solid_backgrounds', {
  id: int().primaryKey({ autoIncrement: true }),
  presetId: int()
    .references(() => effectPresets.id)
    .notNull(),
  color: text().notNull(),
  alpha: int().notNull().default(1)
})

export const borders = sqliteTable('borders', {
  id: int().primaryKey({ autoIncrement: true }),
  presetId: int()
    .references(() => effectPresets.id)
    .notNull(),

  color: text().notNull().default('#000000'),
  radius: int().notNull().default(8),
  width: int().notNull().default(1)
})

export const shadows = sqliteTable('shadows', {
  id: int().primaryKey({ autoIncrement: true }),
  presetId: int()
    .references(() => effectPresets.id)
    .notNull(),
  name: text().notNull(),
  color: text().notNull(),
  alpha: int().notNull().default(1),
  offsetX: int().notNull().default(5),
  offsetY: int().notNull().default(5),
  blur: int().notNull().default(10)
})

// SEED meta to track if the seed has been run before
export const seedMeta = sqliteTable('seed_meta', {
  key: text().primaryKey(),
  value: text().notNull()
})
