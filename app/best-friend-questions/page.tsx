import type { Metadata } from 'next'
import Link from 'next/link'
import { QUESTION_POOL } from '@/lib/questions'

const title = '50 Fun & Flirty Best Friend Quiz Questions (2027) 💖'
const description =
  'Browse 50 fun, relatable, and playfully flirty "How Well Do You Know Me" questions for your best friend, crush, or partner — then turn your favorites into a free live quiz in seconds!'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Best Friend Quiz Questions 2027',
    'How Well Do You Know Me Questions',
    'Flirty Questions to Ask Your Crush',
    'Fun Questions for Best Friends',
    'Couple Quiz Questions',
  ],
  alternates: { canonical: '/best-friend-questions' },
  openGraph: {
    type: 'article',
    title,
    description,
    url: '/best-friend-questions',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: '50 Fun & Flirty Best Friend Quiz Questions' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
}

export default function BestFriendQuestionsPage() {
  const friendlyQuestions = QUESTION_POOL.filter((q) => q.id < 25)
  const flirtyQuestions = QUESTION_POOL.filter((q) => q.id >= 25)

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <p className="inline-flex rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary shadow-sm">
          2027 Question Bank
        </p>
        <h1 className="mt-3 text-balance font-heading text-3xl font-bold leading-tight sm:text-5xl">
          50 Fun &amp; Flirty <span className="text-gradient-pink">Best Friend Questions</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Looking for the best &ldquo;How well do you know me?&rdquo; questions for your bestie, crush, or partner? All
          50 questions below are built right into our free quiz maker!
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link href="/#game" className="btn-glossy rounded-full px-6 py-3 text-base">
            Create Your Free Quiz Now ✨
          </Link>
          <Link
            href="/crush-quiz"
            className="rounded-full border-2 border-pink-200 bg-white/90 px-5 py-3 text-sm font-bold text-primary shadow-sm transition hover:border-primary"
          >
            Try Flirty Crush Mode 💘
          </Link>
        </div>
      </div>

      <section className="glass-card mt-10 rounded-[2rem] p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          25 Fun &amp; Relatable Bestie Questions <span aria-hidden="true">🧸</span>
        </h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {friendlyQuestions.map((q, idx) => (
            <li
              key={q.id}
              className="flex gap-3 rounded-2xl border border-pink-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-pink-100 font-heading text-xs font-bold text-primary">
                {idx + 1}
              </span>
              <span className="font-semibold text-foreground">{q.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="glass-card mt-8 rounded-[2rem] p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          25 Playful &amp; Flirty Crush Questions <span aria-hidden="true">💘</span>
        </h2>
        <ol start={26} className="mt-5 grid gap-3 sm:grid-cols-2">
          {flirtyQuestions.map((q, idx) => (
            <li
              key={q.id}
              className="flex gap-3 rounded-2xl border border-purple-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-purple-100 font-heading text-xs font-bold text-primary">
                {idx + 26}
              </span>
              <span className="font-semibold text-foreground">{q.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="glass-card mt-10 rounded-[2rem] bg-gradient-to-br from-pink-100/90 via-white/90 to-purple-100/90 p-7 text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">Ready to dare your friends? 🎉</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
          Pick any 10 of these questions (or write your own), share your clean short link, and see who claims #1 on your
          live Bestie Leaderboard!
        </p>
        <Link href="/#game" className="btn-glossy mt-5 inline-flex rounded-full px-7 py-3.5 text-base">
          Start My Quiz Now 💖
        </Link>
      </div>
    </main>
  )
}
