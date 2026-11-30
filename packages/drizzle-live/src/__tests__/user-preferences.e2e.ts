import '@sebspark/expect-eventually'
import {
  PostgreSqlContainer,
  type StartedPostgreSqlContainer,
} from '@testcontainers/postgresql'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/node-postgres'
import {
  date,
  integer,
  jsonb,
  pgTable,
  primaryKey,
  text,
  timestamp,
} from 'drizzle-orm/pg-core'
import { Pool } from 'pg'
import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest'
import {
  createListener,
  defineLiveTable,
  type Listener,
  live,
  writeAndNotify,
} from '../index'

// The same use case as pg-live, with a Drizzle schema: camelCase in the code,
// snake_case in the database.

const userPreferences = pgTable('user_preferences', {
  userId: text().primaryKey(),
  channels: text().array().notNull(),
  quietHours: jsonb().$type<{ from: string; to: string }>(),
  updatedAt: timestamp({ withTimezone: true }).notNull(),
})

const userPrefs = defineLiveTable(userPreferences, { casing: 'snake_case' })

const IMAGE_POSTGRES =
  'postgres:19-alpine@sha256:cac45fb483caee3668946088a1c0532db89d5285c28dbfeac889b4068296e06f'

// Polling for changes that arrive through Postgres
const withinFiveSeconds = { timeout: 5000, interval: 10 }

let container: StartedPostgreSqlContainer
let connectionString: string
let producerPool: Pool
let producer: ReturnType<typeof drizzle>
// The workers' database client. Not part of drizzle-live, so set up outside the tests.
let pool: Pool
let db: ReturnType<typeof drizzle>
// The listener a test creates, closed after each test
let listener: Listener | undefined

beforeAll(async () => {
  container = await new PostgreSqlContainer(IMAGE_POSTGRES).start()
  connectionString = container.getConnectionUri()
  producerPool = new Pool({ connectionString })
  producer = drizzle({ client: producerPool, casing: 'snake_case' })
  await producerPool.query(`
    CREATE TABLE user_preferences (
      user_id text PRIMARY KEY,
      channels text[] NOT NULL,
      quiet_hours jsonb,
      updated_at timestamptz NOT NULL
    )
  `)
})

beforeEach(async () => {
  pool = new Pool({ connectionString })
  db = drizzle({ client: pool, casing: 'snake_case' })
  await producerPool.query('TRUNCATE user_preferences')
})

afterEach(async () => {
  await listener?.close()
  listener = undefined
  await pool.end()
})

afterAll(async () => {
  await producerPool?.end()
  await container?.stop()
})

describe('a worker starting up', () => {
  it('has every row, with camelCase keys and Date values like a Drizzle select', async () => {
    await producer.insert(userPreferences).values({
      userId: 'anna',
      channels: ['push'],
      quietHours: { from: '22:00', to: '07:00' },
      updatedAt: new Date('2026-11-01T08:00:00Z'),
    })
    listener = createListener({ connectionString })

    const prefs = await live(db, userPrefs, { listener })

    expect(prefs.get('anna')).toEqual({
      userId: 'anna',
      channels: ['push'],
      quietHours: { from: '22:00', to: '07:00' },
      updatedAt: new Date('2026-11-01T08:00:00Z'),
    })
  })
})

describe('with anna and bob in the table', () => {
  beforeEach(async () => {
    await producer.insert(userPreferences).values([
      {
        userId: 'anna',
        channels: ['push'],
        quietHours: { from: '22:00', to: '07:00' },
        updatedAt: new Date('2026-11-01T08:00:00Z'),
      },
      {
        userId: 'bob',
        channels: ['push', 'email'],
        quietHours: null,
        updatedAt: new Date('2026-11-02T08:00:00Z'),
      },
    ])
  })

  describe('a user changing preferences through writeAndNotify', () => {
    it('reaches the worker with camelCase keys and Date values', async () => {
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })

      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .update(userPreferences)
          .set({
            channels: ['sms'],
            updatedAt: new Date('2026-11-03T08:00:00Z'),
          })
          .where(eq(userPreferences.userId, 'anna'))
        return ['anna'] // the keys of the rows this transaction changed
      })

      await expect(() => prefs.get('anna'))
        .eventually(withinFiveSeconds)
        .toEqual({
          userId: 'anna',
          channels: ['sms'],
          quietHours: { from: '22:00', to: '07:00' },
          updatedAt: new Date('2026-11-03T08:00:00Z'),
        })
    })

    it('reaches the worker the same way when the row is too big for a notification', async () => {
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })
      // Postgres rejects notifications of 8000 bytes or more
      const quietHours = { from: '22:00', to: 'x'.repeat(10_000) }

      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .update(userPreferences)
          .set({ quietHours })
          .where(eq(userPreferences.userId, 'anna'))
        return ['anna']
      })

      await expect(() => prefs.get('anna'))
        .eventually(withinFiveSeconds)
        .toEqual({
          userId: 'anna',
          channels: ['push'],
          quietHours,
          updatedAt: new Date('2026-11-01T08:00:00Z'),
        })
    })

    it('emits delete with the key for a removed user', async () => {
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })
      const deleted: string[] = []
      prefs.on('delete', (userId) => deleted.push(userId))

      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .delete(userPreferences)
          .where(eq(userPreferences.userId, 'bob'))
        return ['bob']
      })

      await expect(() => deleted)
        .eventually(withinFiveSeconds)
        .toEqual(['bob'])
      expect(prefs.has('bob')).toBe(false)
    })

    it('changes nothing when the transaction rolls back', async () => {
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })

      await expect(
        writeAndNotify(producer, userPrefs, async (tx) => {
          await tx
            .update(userPreferences)
            .set({ channels: ['sms'] })
            .where(eq(userPreferences.userId, 'anna'))
          throw new Error('rejected by the service')
        })
      ).rejects.toThrow('rejected by the service')

      // A later committed change proves notifications are flowing
      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .update(userPreferences)
          .set({ channels: ['sms'] })
          .where(eq(userPreferences.userId, 'bob'))
        return ['bob']
      })
      await expect(() => prefs.get('bob')?.channels)
        .eventually(withinFiveSeconds)
        .toEqual(['sms'])
      expect(prefs.get('anna')?.channels).toEqual(['push'])
    })

    it('supports once and off on events like pg-live', async () => {
      // README: drizzle-live returns the same read-only Live API as pg-live
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })
      const onceUpdates: Array<typeof userPreferences.$inferSelect> = []
      const changes: unknown[][] = []
      const onChange = (type: unknown, payload: unknown) =>
        changes.push([type, payload])
      prefs.once('update', (row) => onceUpdates.push(row))
      prefs.on('change', onChange)
      prefs.off('change', onChange)

      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .update(userPreferences)
          .set({ channels: ['sms'] })
          .where(eq(userPreferences.userId, 'anna'))
        return ['anna']
      })
      await writeAndNotify(producer, userPrefs, async (tx) => {
        await tx
          .update(userPreferences)
          .set({ channels: ['news'] })
          .where(eq(userPreferences.userId, 'bob'))
        return ['bob']
      })

      await expect(() => onceUpdates.map((row) => row.userId))
        .eventually(withinFiveSeconds)
        .toEqual(['anna'])
      expect(changes).toEqual([])
    })

    it('ends on the latest committed row after concurrent writes to one key', async () => {
      // README: everything pg-live guarantees applies here
      listener = createListener({ connectionString })
      const prefs = await live(db, userPrefs, { listener })

      await Promise.all(
        Array.from({ length: 20 }, (_, i) =>
          writeAndNotify(producer, userPrefs, async (tx) => {
            await tx
              .update(userPreferences)
              .set({
                quietHours: {
                  from: String(i).padStart(2, '0') + ':00',
                  to: i % 2 === 0 ? 'x'.repeat(10_000) : '07:00',
                },
              })
              .where(eq(userPreferences.userId, 'anna'))
            return ['anna']
          })
        )
      )

      const [latest] = await db
        .select()
        .from(userPreferences)
        .where(eq(userPreferences.userId, 'anna'))
      await expect(() => prefs.get('anna'))
        .eventually(withinFiveSeconds)
        .toEqual(latest)
    }, 10_000)
  })
})

describe('a table with other simple column types', () => {
  // The README: rows look like the rows a Drizzle select() returns, whether
  // they came from hydration, a notification payload, or a read by key
  const readings = pgTable('readings', {
    id: integer().primaryKey(),
    takenAt: timestamp(),
    day: date(),
    label: jsonb().$type<string>(),
  })
  const liveReadings = defineLiveTable(readings, { casing: 'snake_case' })

  const reading = {
    id: 1,
    takenAt: new Date('2026-11-01T08:00:00Z'),
    day: '2026-11-01',
    label: '{"looks":"like json"}',
  }

  beforeAll(async () => {
    await producerPool.query(`
      CREATE TABLE readings (
        id integer PRIMARY KEY,
        taken_at timestamp,
        day date,
        label jsonb
      )
    `)
  })

  beforeEach(async () => {
    await producerPool.query('TRUNCATE readings')
  })

  it('has rows like a Drizzle select when live() resolves', async () => {
    await producer.insert(readings).values(reading)
    listener = createListener({ connectionString })

    const rows = await live(db, liveReadings, { listener })

    const [selected] = await db.select().from(readings)
    expect(rows.get(1)).toEqual(selected)
  })

  it('has rows like a Drizzle select from a notification', async () => {
    listener = createListener({ connectionString })
    const rows = await live(db, liveReadings, { listener })

    await writeAndNotify(producer, liveReadings, async (tx) => {
      await tx.insert(readings).values(reading)
      return [1]
    })

    const [selected] = await db.select().from(readings)
    await expect(() => rows.get(1))
      .eventually(withinFiveSeconds)
      .toEqual(selected)
  }, 10_000)
})

describe('a schema with camelCase casing', () => {
  // As with drizzle(), snake_case properties are stored in camelCase columns
  const camelPreferences = pgTable('camel_preferences', {
    user_id: text().primaryKey(),
    quiet_hours: text(),
  })
  const camelPrefs = defineLiveTable(camelPreferences, { casing: 'camelCase' })

  beforeAll(async () => {
    await producerPool.query(`
      CREATE TABLE camel_preferences (
        "userId" text PRIMARY KEY,
        "quietHours" text
      )
    `)
  })

  it('reaches the worker through writeAndNotify', async () => {
    const camelProducer = drizzle({ client: producerPool, casing: 'camelCase' })
    const camelDb = drizzle({ client: pool, casing: 'camelCase' })
    await camelProducer
      .insert(camelPreferences)
      .values({ user_id: 'anna', quiet_hours: '22-07' })
    listener = createListener({ connectionString })
    const prefs = await live(camelDb, camelPrefs, { listener })

    await writeAndNotify(camelProducer, camelPrefs, async (tx) => {
      await tx
        .update(camelPreferences)
        .set({ quiet_hours: '23-06' })
        .where(eq(camelPreferences.user_id, 'anna'))
      return ['anna']
    })

    await expect(() => prefs.get('anna'))
      .eventually(withinFiveSeconds)
      .toEqual({ user_id: 'anna', quiet_hours: '23-06' })
  }, 10_000)
})

describe('the key column', () => {
  const accounts = pgTable('accounts', {
    id: integer().primaryKey(),
    email: text().notNull().unique(),
    name: text().notNull(),
  })

  beforeAll(async () => {
    await producerPool.query(`
      CREATE TABLE accounts (
        id integer PRIMARY KEY,
        email text NOT NULL UNIQUE,
        name text NOT NULL
      )
    `)
  })

  it('can be a column other than the primary key', async () => {
    const liveAccounts = defineLiveTable(accounts, {
      key: accounts.email,
      casing: 'snake_case',
    })
    await producer
      .insert(accounts)
      .values({ id: 1, email: 'anna@example.com', name: 'Anna' })
    listener = createListener({ connectionString })
    const rows = await live(db, liveAccounts, { listener })

    await writeAndNotify(producer, liveAccounts, async (tx) => {
      await tx
        .update(accounts)
        .set({ name: 'Anna B' })
        .where(eq(accounts.email, 'anna@example.com'))
      return ['anna@example.com']
    })

    await expect(() => rows.get('anna@example.com')?.name)
      .eventually(withinFiveSeconds)
      .toBe('Anna B')
  }, 10_000)

  it('must be passed for a table with a composite primary key', () => {
    const memberships = pgTable(
      'memberships',
      { userId: text().notNull(), groupId: text().notNull() },
      (table) => [primaryKey({ columns: [table.userId, table.groupId] })]
    )

    expect(() => defineLiveTable(memberships)).toThrow(
      'memberships has no primary key; pass the key column'
    )
  })
})

describe('a column added while workers are running', () => {
  afterEach(async () => {
    await producerPool.query(
      'ALTER TABLE user_preferences DROP COLUMN IF EXISTS locale'
    )
  })

  it('is left out of the rows while the schema does not have it', async () => {
    await producer.insert(userPreferences).values({
      userId: 'anna',
      channels: ['push'],
      updatedAt: new Date('2026-11-01T08:00:00Z'),
    })
    listener = createListener({ connectionString })
    const prefs = await live(db, userPrefs, { listener })

    await producerPool.query(
      `ALTER TABLE user_preferences ADD COLUMN locale text DEFAULT 'sv'`
    )
    await writeAndNotify(producer, userPrefs, async (tx) => {
      await tx
        .update(userPreferences)
        .set({ channels: ['sms'] })
        .where(eq(userPreferences.userId, 'anna'))
      return ['anna']
    })

    await expect(() => prefs.get('anna')?.channels)
      .eventually(withinFiveSeconds)
      .toEqual(['sms'])
    expect(prefs.get('anna')).not.toHaveProperty('locale')
  }, 10_000)

  it('is undefined on rows loaded before it was added, when the schema has it', async () => {
    const withLocale = pgTable('user_preferences', {
      userId: text().primaryKey(),
      channels: text().array().notNull(),
      quietHours: jsonb().$type<{ from: string; to: string }>(),
      updatedAt: timestamp({ withTimezone: true }).notNull(),
      locale: text(),
    })
    const prefsWithLocale = defineLiveTable(withLocale, {
      casing: 'snake_case',
    })
    await producer.insert(userPreferences).values([
      {
        userId: 'anna',
        channels: ['push'],
        updatedAt: new Date('2026-11-01T08:00:00Z'),
      },
      {
        userId: 'bob',
        channels: ['push'],
        updatedAt: new Date('2026-11-01T08:00:00Z'),
      },
    ])
    listener = createListener({ connectionString })
    const prefs = await live(db, prefsWithLocale, { listener })

    await producerPool.query(
      'ALTER TABLE user_preferences ADD COLUMN locale text'
    )
    await writeAndNotify(producer, prefsWithLocale, async (tx) => {
      await tx
        .update(withLocale)
        .set({ channels: ['sms'] })
        .where(eq(withLocale.userId, 'bob'))
      return ['bob']
    })

    await expect(() => prefs.get('bob')?.locale)
      .eventually(withinFiveSeconds)
      .toBeNull()
    expect(prefs.get('anna')?.locale).toBeUndefined()
  }, 10_000)
})
