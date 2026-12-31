import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { Redis } from '@upstash/redis'
import { NextResponse } from 'next/server'
import {
  MAX_ENTRIES_PER_QUIZ,
  entryKey,
  isValidQuizId,
  mergeBest,
  parseStoredEntry,
  parseSubmission,
  type LeaderboardEntry,
  type LeaderboardResponse,
} from '@/lib/leaderboard'

const TTL_SECONDS = 60 * 60 * 24 * 90
const MAX_BODY_BYTES = 1024
const NO_STORE = { 'Cache-Control': 'no-store' }
const LOCAL_BOARD_PATH = path.join(process.cwd(), '.next', 'cache', 'pinkbestie-leaderboard.json')

type MemoryStore = Map<string, Map<string, LeaderboardEntry>>

const globalStore = globalThis as typeof globalThis & { __bestieLeaderboard?: MemoryStore }
const memory: MemoryStore = (globalStore.__bestieLeaderboard ??= new Map())

let redisClient: Redis | null | undefined

function getRedis(): Redis | null {
  if (redisClient !== undefined) return redisClient
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN
  redisClient = url && token ? new Redis({ url, token }) : null
  return redisClient
}

const redisKey = (quizId: string) => `bestie:leaderboard:${quizId}`

async function readDiskBoard(quizId: string): Promise<LeaderboardEntry[]> {
  try {
    const raw = await readFile(LOCAL_BOARD_PATH, 'utf8')
    const parsed = JSON.parse(raw) as Record<string, unknown>
    const list = parsed?.[quizId]
    if (!Array.isArray(list)) return []
    return list
      .map((item) => parseStoredEntry(item, quizId))
      .filter((entry): entry is LeaderboardEntry => entry !== null)
  } catch {
    return []
  }
}

async function writeDiskBoard(quizId: string, entries: LeaderboardEntry[]): Promise<void> {
  try {
    let parsed: Record<string, LeaderboardEntry[]> = {}
    try {
      const raw = await readFile(LOCAL_BOARD_PATH, 'utf8')
      const obj = JSON.parse(raw) as unknown
      if (obj && typeof obj === 'object') parsed = obj as Record<string, LeaderboardEntry[]>
    } catch {
      // File doesn't exist yet
    }
    parsed[quizId] = entries
    await mkdir(path.dirname(LOCAL_BOARD_PATH), { recursive: true })
    await writeFile(LOCAL_BOARD_PATH, JSON.stringify(parsed), 'utf8')
  } catch {
    // Ignore on read-only serverless filesystem
  }
}

async function readMemory(quizId: string): Promise<LeaderboardEntry[]> {
  const mem = [...(memory.get(quizId)?.values() ?? [])]
  const disk = await readDiskBoard(quizId)
  return mergeBest([...mem, ...disk])
}

async function writeMemory(entry: LeaderboardEntry): Promise<void> {
  const existingList = await readMemory(entry.quizId)
  const board = memory.get(entry.quizId) ?? new Map<string, LeaderboardEntry>()
  for (const item of existingList) board.set(entryKey(item.friendName), item)

  const key = entryKey(entry.friendName)
  const current = board.get(key)
  const isNew = !current
  if (isNew && board.size >= MAX_ENTRIES_PER_QUIZ) return
  if (!current || entry.score / entry.total > current.score / current.total) board.set(key, entry)
  memory.set(entry.quizId, board)
  await writeDiskBoard(entry.quizId, mergeBest([...board.values()]))
}

async function readEntries(quizId: string): Promise<LeaderboardResponse> {
  const redis = getRedis()
  if (redis) {
    try {
      const stored = await redis.hgetall<Record<string, unknown>>(redisKey(quizId))
      const entries = Object.values(stored ?? {})
        .map((value) => parseStoredEntry(value, quizId))
        .filter((entry): entry is LeaderboardEntry => entry !== null)
      return { entries: mergeBest(entries), storage: 'redis' }
    } catch (error) {
      console.error('[leaderboard] Redis read failed, using memory fallback', error)
    }
  }
  return { entries: await readMemory(quizId), storage: 'memory' }
}

async function writeEntry(entry: LeaderboardEntry): Promise<void> {
  const redis = getRedis()
  if (redis) {
    try {
      const key = redisKey(entry.quizId)
      const field = entryKey(entry.friendName)
      const existing = parseStoredEntry(await redis.hget(key, field), entry.quizId)
      if (existing && existing.score / existing.total >= entry.score / entry.total) return
      if (!existing && (await redis.hlen(key)) >= MAX_ENTRIES_PER_QUIZ) return
      await redis.hset(key, { [field]: entry })
      await redis.expire(key, TTL_SECONDS)
      return
    } catch (error) {
      console.error('[leaderboard] Redis write failed, using memory fallback', error)
    }
  }
  await writeMemory(entry)
}

export async function GET(request: Request) {
  const quizId = new URL(request.url).searchParams.get('quizId')
  if (!isValidQuizId(quizId)) {
    return NextResponse.json({ error: 'Invalid quizId' }, { status: 400, headers: NO_STORE })
  }
  return NextResponse.json(await readEntries(quizId), { headers: NO_STORE })
}

export async function POST(request: Request) {
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413, headers: NO_STORE })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400, headers: NO_STORE })
  }

  const entry = parseSubmission(body, Date.now())
  if (!entry) {
    return NextResponse.json({ error: 'Invalid score payload' }, { status: 400, headers: NO_STORE })
  }

  await writeEntry(entry)
  return NextResponse.json(await readEntries(entry.quizId), { headers: NO_STORE })
}
