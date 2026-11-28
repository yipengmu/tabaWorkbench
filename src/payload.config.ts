import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { buildConfig } from 'payload'

import { Users } from './collections/Users'

const directory = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: directory },
    meta: { titleSuffix: ' · Taba Workbench' },
  },
  collections: [Users],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    push: false,
    schemaName: 'payload',
  }),
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? '',
  telemetry: false,
  typescript: {
    outputFile: path.resolve(directory, 'payload-types.ts'),
  },
})
