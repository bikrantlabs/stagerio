import { int, sqliteTable, text } from 'drizzle-orm/sqlite-core'

export const watchedFolders = sqliteTable('watchedFolders', {
  id: int().primaryKey({ autoIncrement: true }),
  folderName: text().notNull(),
  folderPath: text().notNull().unique()
})
