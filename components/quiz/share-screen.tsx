'use client'

import { useState } from 'react'
import { ExternalLink, RotateCcw } from 'lucide-react'
import { Confetti } from './confetti'
import { ShareButtons } from './share-buttons'

export function ShareScreen({ name, link, onCreateNew }: { name: string; link: string; onCreateNew: () => void }) {
  const [burst] = useState(1)

  return (
    <div className="flex flex-col gap-5 animate-pop">
      <Confetti burst={burst} />
      <div className="text-center">
        <p className="text-4xl" aria-hidden="true">
          🎉🧸
        </p>
        <h2 className="mt-2 text-balance font-heading text-2xl font-semibold">Your quiz is ready, {name}!</h2>
        <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
          Share your link now and see who really knows you best.
        </p>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-primary/50 bg-pink-50 p-3">
        <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Your invite link</p>
        <p className="mt-1 break-all font-mono text-sm text-foreground">{link}</p>
      </div>

      <ShareButtons link={link} />

      <div className="flex flex-wrap gap-2">
        <a
          href={link}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white px-4 py-2 text-sm font-bold transition hover:border-primary"
        >
          <ExternalLink className="size-4" aria-hidden="true" />
          Preview Quiz
        </a>
        <button
          type="button"
          onClick={onCreateNew}
          className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white px-4 py-2 text-sm font-bold transition hover:border-primary"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Create New Quiz
        </button>
      </div>
    </div>
  )
}
