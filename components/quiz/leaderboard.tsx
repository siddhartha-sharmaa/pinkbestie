'use client'

import { RefreshCw } from 'lucide-react'
import useSWR from 'swr'
import { fetchLeaderboard, leaderboardUrl } from '@/lib/leaderboard-client'
import { cn } from '@/lib/utils'

const MAX_VISIBLE = 25

function RankBadge({ rank }: { rank: number }) {
  const medal = rank === 1 ? '👑' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : null
  return (
    <span
      aria-label={`Rank ${rank}`}
      className={cn(
        'flex h-10 min-w-11 shrink-0 items-center justify-center gap-0.5 rounded-full px-2 font-heading text-xs font-bold',
        rank === 1 && 'bg-amber-200/90 text-amber-950 shadow-sm',
        rank === 2 && 'bg-slate-200/90 text-slate-800 shadow-sm',
        rank === 3 && 'bg-orange-200/80 text-orange-950 shadow-sm',
        rank > 3 && 'bg-pink-100 text-muted-foreground',
      )}
    >
      {medal && <span className="text-base leading-none" aria-hidden="true">{medal}</span>}
      <span>#{rank}</span>
    </span>
  )
}

export function Leaderboard({ quizId, highlightName }: { quizId: string; highlightName?: string | null }) {
  const { data, isValidating, mutate } = useSWR(leaderboardUrl(quizId), fetchLeaderboard, {
    revalidateOnFocus: true,
    dedupingInterval: 500,
    refreshInterval: 10000,
  })
  const allEntries = data?.entries ?? []
  const entries = allEntries.slice(0, MAX_VISIBLE)
  const normalizedHighlight = highlightName?.trim().toLowerCase() ?? null
  const playerRank = normalizedHighlight
    ? allEntries.findIndex((entry) => entry.friendName.toLowerCase() === normalizedHighlight) + 1
    : 0

  return (
    <section
      id="leaderboard"
      aria-labelledby="leaderboard-title"
      className="glass-card mt-6 w-full max-w-md rounded-[2rem] p-5 sm:p-6"
    >
      <h2 id="leaderboard-title" className="text-balance text-center font-heading text-2xl font-semibold leading-tight">
        Bestie Leaderboard 🏆
      </h2>
      <p className="mt-1 text-center text-sm text-muted-foreground">
        {allEntries.length > 0
          ? `${allEntries.length} ${allEntries.length === 1 ? 'friend has' : 'friends have'} played so far`
          : '(See who scored the highest)'}
      </p>

      {playerRank > 0 && (
        <p className="mt-3 rounded-2xl border border-pink-200 bg-gradient-to-r from-pink-100/90 to-purple-100/90 px-4 py-2 text-center text-sm font-bold text-primary shadow-sm">
          🎉 You ranked #{playerRank} out of {allEntries.length}!
        </p>
      )}

      {!data ? (
        <p className="mt-5 text-center text-sm text-muted-foreground" role="status">
          Loading scores...
        </p>
      ) : entries.length === 0 ? (
        <p className="mt-5 rounded-2xl bg-pink-50 p-4 text-center text-sm leading-relaxed text-muted-foreground">
          No one has played yet 🙈 Share your link and see who claims #1 first ✨
        </p>
      ) : (
        <ol className="mt-5 flex flex-col gap-2.5">
          {entries.map((entry, index) => {
            const rank = index + 1
            const isYou = normalizedHighlight !== null && entry.friendName.toLowerCase() === normalizedHighlight
            return (
              <li
                key={entry.friendName.toLowerCase()}
                className={cn(
                  'flex items-center gap-3 rounded-2xl border-2 px-3 py-2.5 transition',
                  isYou
                    ? 'border-primary bg-pink-100/90 shadow-md ring-2 ring-pink-300/60'
                    : index === 0
                      ? 'border-amber-300 bg-amber-50'
                      : 'border-pink-100 bg-pink-50/70',
                )}
              >
                <RankBadge rank={rank} />
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="truncate font-bold text-foreground">{entry.friendName}</span>
                  {isYou && (
                    <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[11px] font-bold text-white">
                      You ✨
                    </span>
                  )}
                </div>
                <span className="shrink-0 font-heading text-base font-semibold text-primary">
                  {entry.score}/{entry.total} pts
                </span>
              </li>
            )
          })}
        </ol>
      )}

      <button
        type="button"
        onClick={() => void mutate()}
        disabled={isValidating}
        className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white px-4 py-2 text-sm font-bold text-foreground transition hover:border-primary disabled:opacity-60"
      >
        <RefreshCw className={cn('size-4', isValidating && 'animate-spin')} aria-hidden="true" />
        Refresh Scores 🔄
      </button>
    </section>
  )
}
