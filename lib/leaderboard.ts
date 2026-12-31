export type LeaderboardEntry = {
  quizId: string
  friendName: string
  score: number
  total: number
  timestamp: number
}

export type LeaderboardResponse = {
  entries: LeaderboardEntry[]
  storage: 'redis' | 'memory' | 'local'
}

export const MAX_FRIEND_NAME = 24
export const MAX_QUESTIONS = 15
export const MAX_ENTRIES_PER_QUIZ = 100
export const QUIZ_ID_PATTERN = /^[a-z0-9]{8,32}$/

export function isValidQuizId(value: unknown): value is string {
  return typeof value === 'string' && QUIZ_ID_PATTERN.test(value)
}

export function cleanFriendName(value: unknown): string | null {
  if (typeof value !== 'string') return null
  // eslint-disable-next-line no-control-regex
  const cleaned = value.replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_FRIEND_NAME)
  return cleaned.length > 0 ? cleaned : null
}

export function entryKey(friendName: string): string {
  return friendName.toLowerCase()
}

/** Validates untrusted input and returns a trusted entry. The timestamp is always set by the caller, never the client. */
export function parseSubmission(input: unknown, timestamp: number): LeaderboardEntry | null {
  if (!input || typeof input !== 'object') return null
  const { quizId, friendName, score, total } = input as Record<string, unknown>
  const name = cleanFriendName(friendName)
  if (!isValidQuizId(quizId) || !name) return null
  if (!Number.isInteger(total) || (total as number) < 1 || (total as number) > MAX_QUESTIONS) return null
  if (!Number.isInteger(score) || (score as number) < 0 || (score as number) > (total as number)) return null
  return { quizId, friendName: name, score: score as number, total: total as number, timestamp }
}

/** Re-checks stored data before trusting it (Redis values and localStorage can both be tampered with). */
export function parseStoredEntry(input: unknown, quizId: string): LeaderboardEntry | null {
  if (!input || typeof input !== 'object') return null
  const { timestamp } = input as Record<string, unknown>
  const entry = parseSubmission({ ...(input as object), quizId }, typeof timestamp === 'number' ? timestamp : 0)
  return entry
}

export function rankEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort((a, b) => {
    const ratioDiff = b.score / b.total - a.score / a.total
    if (ratioDiff !== 0) return ratioDiff
    if (b.score !== a.score) return b.score - a.score
    return a.timestamp - b.timestamp
  })
}

/** Keeps each friend's best result (case-insensitive name). */
export function mergeBest(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  const best = new Map<string, LeaderboardEntry>()
  for (const entry of entries) {
    const key = entryKey(entry.friendName)
    const current = best.get(key)
    if (!current || entry.score / entry.total > current.score / current.total) best.set(key, entry)
  }
  return rankEntries([...best.values()])
}
