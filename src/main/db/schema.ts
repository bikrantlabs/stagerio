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

  height: int(),
  width: int(),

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
