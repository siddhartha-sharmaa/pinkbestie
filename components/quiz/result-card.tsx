'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Download } from 'lucide-react'
import { detectGender } from '@/lib/gender'
import { getResultTier } from '@/lib/quiz-codec'
import { downloadOrShareStoryCard } from '@/lib/story-card'
import { Confetti } from './confetti'
import { ShareButtons } from './share-buttons'
import { useToast } from './use-toast'

type ResultCardProps = { creatorName: string; playerName: string; score: number; total: number }

export function ResultCard({ creatorName, playerName, score, total }: ResultCardProps) {
  const router = useRouter()
  const { show, toast } = useToast()
  const tier = getResultTier(score, total, detectGender(creatorName))
  const [burst] = useState(score / total >= 0.5 ? 1 : 0)
  const [link] = useState(() => window.location.href)
  const [savingCard, setSavingCard] = useState(false)

  const handleSaveStoryCard = async () => {
    if (savingCard) return
    setSavingCard(true)
    try {
      const outcome = await downloadOrShareStoryCard({
        creatorName,
        playerName,
        score,
        total,
        tierTitle: tier.title,
        tierEmoji: tier.emoji,
        tierMessage: tier.message,
        siteHost: window.location.host,
      })
      if (outcome === 'downloaded') show('Story Card saved! Post it on Instagram Story or WhatsApp Status 📸✨')
      else if (outcome === 'failed') show('Could not generate Story Card. Please try again!')
    } finally {
      setSavingCard(false)
    }
  }

  return (
    <div className="flex flex-col gap-5 animate-pop">
      <Confetti burst={burst} count={34} />
      <div className="relative overflow-hidden rounded-3xl border-2 border-pink-200 bg-gradient-to-b from-pink-50 to-purple-50 p-5 text-center shadow-md">
        <div className="mx-auto w-fit rounded-full bg-white p-1.5 shadow-[0_0_36px_rgba(244,114,182,0.5)] ring-4 ring-pink-200/80">
          <Image
            src="/images/teddy.jpg"
            alt="Cute teddy bear hugging a heart"
            width={120}
            height={120}
            className="size-24 animate-float rounded-full object-cover"
          />
        </div>
        <p className="mt-3 break-words text-sm font-bold uppercase tracking-wide text-muted-foreground">
          {playerName} × {creatorName}
        </p>
        <p className="mt-1 font-heading text-6xl font-bold text-primary">
          {score}/{total}
        </p>
        <h2 className="mt-2 text-balance font-heading text-2xl font-semibold">
          {tier.title} <span aria-hidden="true">{tier.emoji}</span>
        </h2>
        <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">{tier.message}</p>
      </div>

      <button
        type="button"
        onClick={() => void handleSaveStoryCard()}
        disabled={savingCard}
        className="btn-insta flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-base"
      >
        <Download className="size-5 shrink-0" aria-hidden="true" />
        {savingCard ? 'Creating Story Card...' : 'Save Story Card for Insta / Status 📸'}
      </button>

      <ShareButtons link={link} />

      <button
        type="button"
        onClick={() => router.push('/#game')}
        className="btn-glossy animate-cute-bounce rounded-3xl px-4 py-4 text-lg leading-snug"
      >
        Your Turn! Create Your Own Quiz &amp; Dare Friends 🧸✨
      </button>
      {toast}
    </div>
  )
}
