import { getPayload } from 'payload'

import config from '../src/payload.config'

const email = process.env.PAYLOAD_OWNER_EMAIL
const password = process.env.PAYLOAD_OWNER_PASSWORD

if (!email || !password || password.length < 12) {
  throw new Error('Set PAYLOAD_OWNER_EMAIL and a PAYLOAD_OWNER_PASSWORD of at least 12 characters.')
}

const payload = await getPayload({ config })

try {
  const users = await payload.count({ collection: 'users' })
  if (users.totalDocs > 0) {
    throw new Error('The owner already exists.')
  }
  await payload.create({
    collection: 'users',
    data: { email, password },
  })
  console.log('Created the Payload owner.')
} finally {
  await payload.destroy()
}
