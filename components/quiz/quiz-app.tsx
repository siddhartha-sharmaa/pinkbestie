'use client'

import { useState } from 'react'
import { encodeQuiz, getQuizId, type Quiz } from '@/lib/quiz-codec'
import type { QuizMode } from '@/lib/questions'
import { Creator } from './creator'
import { Leaderboard } from './leaderboard'
import { Player } from './player'
import { ShareScreen } from './share-screen'

type QuizAppProps = {
  quiz: Quiz | null
  data: string | null
  quizIdOverride?: string | null
  mode?: QuizMode
  invalidLink: boolean
}

type Created = { name: string; link: string; quizId: string }

export function QuizApp({ quiz, data, quizIdOverride = null, mode = 'default', invalidLink }: QuizAppProps) {
  const [created, setCreated] = useState<Created | null>(null)
  const [finishedPlayer, setFinishedPlayer] = useState<string | null>(null)

  const playingId = quiz ? (quizIdOverride ?? (data ? getQuizId(data) : null)) : null
  const activeQuizId = playingId ?? created?.quizId ?? null

  const handleCreateComplete = async (newQuiz: Quiz) => {
    const encoded = encodeQuiz(newQuiz)
    let link = `${window.location.origin}/?d=${encoded}`
    let quizId = getQuizId(encoded)

    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: encoded }),
      })
      if (response.ok) {
        const result = (await response.json()) as { shortId?: string }
        if (result.shortId) {
          link = `${window.location.origin}/q/${result.shortId}`
          quizId = result.shortId
        }
      }
    } catch {
      // Fallback to encoded link if short-link API is unreachable.
    }

    setCreated({ name: newQuiz.name, link, quizId })
    document.getElementById('game')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <div
        id="game"
        className="glass-card relative mt-7 w-full max-w-md scroll-mt-20 overflow-hidden rounded-[2rem] p-5 sm:p-7"
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-pink-400 via-rose-400 to-purple-400"
        />
        {quiz && playingId ? (
          <Player quiz={quiz} quizId={playingId} onFinished={setFinishedPlayer} />
        ) : created ? (
          <ShareScreen name={created.name} link={created.link} onCreateNew={() => setCreated(null)} />
        ) : (
          <Creator mode={mode} invalidLink={invalidLink} onComplete={(newQuiz) => void handleCreateComplete(newQuiz)} />
        )}
      </div>
      {activeQuizId && <Leaderboard quizId={activeQuizId} highlightName={finishedPlayer} />}
    </>
  )
}
