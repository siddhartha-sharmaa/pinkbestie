import { mutate } from 'swr'
import {
  mergeBest,
  parseStoredEntry,
  type LeaderboardEntry,
  type LeaderboardResponse,
} from './leaderboard'

const localKey = (quizId: string) => `bestie-leaderboard:${quizId}`

export const leaderboardUrl = (quizId: string) => `/api/leaderboard?quizId=${encodeURIComponent(quizId)}`

function readLocal(quizId: string): LeaderboardEntry[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(localKey(quizId)) ?? '[]')
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((item) => parseStoredEntry(item, quizId))
      .filter((entry): entry is LeaderboardEntry => entry !== null)
  } catch {
    return []
  }
}

function writeLocal(entry: LeaderboardEntry): LeaderboardEntry[] {
  const next = mergeBest([...readLocal(entry.quizId), entry]).slice(0, 50)
  try {
    window.localStorage.setItem(localKey(entry.quizId), JSON.stringify(next))
  } catch {
    // Storage can be unavailable (private mode); the server copy still works.
  }
  return next
}

/** SWR fetcher: server scores merged with this device's saved scores, or the local copy alone if offline. */
export async function fetchLeaderboard(url: string): Promise<LeaderboardResponse> {
  const quizId = new URL(url, window.location.origin).searchParams.get('quizId') ?? ''
  const local = readLocal(quizId)
  try {
    const response = await fetch(url, { cache: 'no-store' })
    if (!response.ok) throw new Error(`Leaderboard request failed: ${response.status}`)
    const data = (await response.json()) as LeaderboardResponse
    const remote = data.entries
      .map((item) => parseStoredEntry(item, quizId))
      .filter((entry): entry is LeaderboardEntry => entry !== null)
    return { entries: mergeBest([...remote, ...local]), storage: data.storage }
  } catch {
    return { entries: mergeBest(local), storage: 'local' }
  }
}

type Score = { quizId: string; friendName: string; score: number; total: number }

/** Saves to this device immediately, pushes to the server, and updates SWR cache without race conditions. */
export async function submitScore({ quizId, friendName, score, total }: Score): Promise<void> {
  const entry: LeaderboardEntry = { quizId, friendName: friendName.trim(), score, total, timestamp: Date.now() }
  const url = leaderboardUrl(quizId)
  const localEntries = writeLocal(entry)

  // Optimistically update the live leaderboard immediately so the player sees their name right away.
  await mutate<LeaderboardResponse>(
    url,
    (current) => ({
      entries: mergeBest([...(current?.entries ?? []), ...localEntries]),
      storage: current?.storage ?? 'local',
    }),
    { revalidate: false },
  )

  try {
    const response = await fetch('/api/leaderboard', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quizId, friendName: entry.friendName, score, total }),
    })
    if (response.ok) {
      const data = (await response.json()) as LeaderboardResponse
      const remote = data.entries
        .map((item) => parseStoredEntry(item, quizId))
        .filter((item): item is LeaderboardEntry => item !== null)
      await mutate<LeaderboardResponse>(
        url,
        { entries: mergeBest([...remote, ...localEntries]), storage: data.storage },
        { revalidate: false },
      )
      return
    }
  } catch {
    // Offline: optimistic localStorage entry keeps the score visible on this device.
  }

  await mutate(url)
}
