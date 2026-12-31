import { randomBytes } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Redis } from '@upstash/redis'

const SHORT_ID_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789'
const SHORT_ID_LENGTH = 8
const TTL_SECONDS = 60 * 60 * 24 * 365 // 1 year
const LOCAL_STORE_PATH = path.join(process.cwd(), '.next', 'cache', 'pinkbestie-quizzes.json')

export const SHORT_ID_PATTERN = /^[a-z0-9]{8,32}$/

type QuizMemoryStore = Map<string, string>
const globalStore = globalThis as typeof globalThis & { __bestieQuizzes?: QuizMemoryStore }
const memory: QuizMemoryStore = (globalStore.__bestieQuizzes ??= new Map())

let redisClient: Redis | null | undefined

function getRedis(): Redis | null {
  if (redisClient !== undefined) return redisClient
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  redisClient = url && token ? new Redis({ url, token }) : null
  return redisClient
}

const redisKey = (id: string) => `bestie:quiz:${id}`

export function isValidShortId(value: unknown): value is string {
  return typeof value === 'string' && SHORT_ID_PATTERN.test(value)
}

function generateShortId(): string {
  const bytes = randomBytes(SHORT_ID_LENGTH)
  let id = ''
  for (let i = 0; i < SHORT_ID_LENGTH; i++) {
    id += SHORT_ID_ALPHABET[bytes[i] % SHORT_ID_ALPHABET.length]
  }
  return id
}

async function readDiskMap(): Promise<Record<string, string>> {
  try {
    const raw = await readFile(LOCAL_STORE_PATH, 'utf8')
    const parsed = JSON.parse(raw) as unknown
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {}
  } catch {
    return {}
  }
}

async function writeDiskEntry(id: string, encoded: string): Promise<void> {
  try {
    const current = await readDiskMap()
    current[id] = encoded
    await mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true })
    await writeFile(LOCAL_STORE_PATH, JSON.stringify(current), 'utf8')
  } catch {
    // Read-only filesystem (e.g. serverless without Redis); memory still holds it for this instance.
  }
}

export async function saveQuiz(encoded: string): Promise<{ shortId: string; storage: 'redis' | 'local' }> {
  const shortId = generateShortId()
  const redis = getRedis()

  if (redis) {
    try {
      await redis.set(redisKey(shortId), encoded, { ex: TTL_SECONDS })
      return { shortId, storage: 'redis' }
    } catch (error) {
      console.error('[quiz-store] Redis write failed, falling back to local store', error)
    }
  }

  memory.set(shortId, encoded)
  await writeDiskEntry(shortId, encoded)
  return { shortId, storage: 'local' }
}

export async function loadQuiz(shortId: string): Promise<string | null> {
  if (!isValidShortId(shortId)) return null

  const redis = getRedis()
  if (redis) {
    try {
      const value = await redis.get<string>(redisKey(shortId))
      if (typeof value === 'string' && value.length > 0) return value
    } catch (error) {
      console.error('[quiz-store] Redis read failed, falling back to local store', error)
    }
  }

  const cached = memory.get(shortId)
  if (cached) return cached

  const disk = await readDiskMap()
  const fromDisk = disk[shortId]
  if (typeof fromDisk === 'string' && fromDisk.length > 0) {
    memory.set(shortId, fromDisk)
    return fromDisk
  }

  return null
}
