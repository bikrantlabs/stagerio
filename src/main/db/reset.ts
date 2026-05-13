import { DB_PATH } from '@lib/constants'
import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import { reset } from 'drizzle-seed'
import * as schema from './schema'

export async function clearDatabase() {
  // For local SQLite file
  const file = DB_PATH
  const client = createClient({
    url: `file:${file}` // Note: 'file:' prefix for local files
  })

  const db = drizzle(client, { schema })

  // @ts-ignore --- It is only for dev environment
  await reset(db, schema)

  await client.close()
  console.log('SQLite database cleared successfully')
}
