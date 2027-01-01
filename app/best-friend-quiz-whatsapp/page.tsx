import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { QuizApp } from '@/components/quiz/quiz-app'
import { Faq } from '@/components/site/faq'
import { HowItWorks } from '@/components/site/how-it-works'

const title = 'Best Friend Quiz for WhatsApp 2027 💬 | Free Friendship Dare Link'
const description =
  'Create your free Best Friend Quiz for WhatsApp in 60 seconds! Pick 10 fun questions, get a clean short link for WhatsApp Status & group chats, and see who knows you best on your live leaderboard.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Best Friend Quiz WhatsApp',
    'WhatsApp Friendship Dare Link 2027',
    'Best Friend Dare Quiz WhatsApp Status',
    'How Well Do You Know Me WhatsApp Quiz',
    'Friendship Test Link for WhatsApp Group',
    'PinkBestie WhatsApp Quiz',
  ],
  alternates: { canonical: '/best-friend-quiz-whatsapp' },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/best-friend-quiz-whatsapp',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: 'Best Friend Quiz for WhatsApp 2027' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
}

const WHATSAPP_TIPS = [
  {
    step: '01',
    title: 'Create Your 10-Question Dare',
    body: 'Enter your name, pick 10 fun or flirty questions from our 50+ bank (or write your own), and lock in your real answers.',
  },
  {
    step: '02',
    title: 'Tap Share on WhatsApp',
    body: 'Get a clean, super-short quiz link with a cute teddy preview card — ready for WhatsApp Status, family groups, or bestie chats.',
  },
  {
    step: '03',
    title: 'Track Your Live Scoreboard',
    body: 'Every time a friend finishes your dare, their name and score out of 10 pop up instantly on your live leaderboard — no app or login needed.',
  },
]

const STATUS_CAPTIONS = [
  'Real besties score at least 8/10 👀 Take my 2027 Best Friend Dare & send your score!',
  'Think you actually know me? Prove it on this 1-minute WhatsApp quiz 🧸💖',
  'Top 3 on my leaderboard get a treat next time we meet 🍕 Tap the link!',
  'Drop your honest score in my DM — no cheating allowed 😂✨',
]

export default function BestFriendQuizWhatsAppPage() {
  return (
    <main>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-3 pt-8 sm:px-4 sm:pt-10">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold text-primary shadow-[0_6px_20px_rgba(217,59,111,0.14)] backdrop-blur-md sm:text-sm">
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" aria-hidden="true" />
            WhatsApp Status &amp; Group Edition <span aria-hidden="true">💬</span>
          </p>

          <div className="mt-6 rounded-full bg-gradient-to-tr from-pink-300 via-white to-purple-200 p-2 shadow-[0_14px_50px_rgba(244,114,182,0.48)] ring-4 ring-white/90">
            <Image
              src="/images/teddy.jpg"
              alt="Cute teddy bear hugging a pink heart"
              width={150}
              height={150}
              priority
              className="size-28 animate-float rounded-full object-cover sm:size-36"
            />
          </div>

          <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Best Friend Quiz for <span className="text-gradient-pink">WhatsApp 2027</span>
          </h1>
          <p className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Make a free &ldquo;How well do you know me?&rdquo; quiz in 60 seconds, share your short link on WhatsApp
            Status or group chats, and find out who your real #1 bestie is 🧸💬
          </p>
        </div>

        <QuizApp quiz={null} data={null} mode="default" invalidLink={false} />

        <section className="glass-card mt-10 w-full rounded-[2rem] p-6 sm:p-8">
          <h2 className="text-center font-heading text-2xl font-bold text-foreground sm:text-3xl">
            How to Share on <span className="text-gradient-pink">WhatsApp</span>
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {WHATSAPP_TIPS.map((item) => (
              <div key={item.step} className="rounded-2xl border border-pink-100 bg-white/80 p-4 shadow-sm">
                <span className="inline-flex rounded-full bg-pink-100 px-2.5 py-0.5 font-heading text-xs font-bold text-primary">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-heading text-base font-bold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card mt-8 w-full rounded-[2rem] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Viral WhatsApp Status Captions to Use <span aria-hidden="true">✨</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Paste one of these captions above your PinkBestie quiz link to get way more friends playing:
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {STATUS_CAPTIONS.map((caption, idx) => (
              <li
                key={idx}
                className="rounded-2xl border border-pink-100 bg-white/80 p-3.5 text-sm font-semibold leading-relaxed text-foreground shadow-sm"
              >
                &ldquo;{caption}&rdquo;
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link
            href="/hindi-friendship-quiz"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur transition hover:border-primary sm:text-sm"
          >
            🇮🇳 Hindi Friendship Quiz
          </Link>
          <Link
            href="/crush-quiz"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur transition hover:border-primary sm:text-sm"
          >
            💘 Flirty Crush Quiz
          </Link>
          <Link
            href="/truth-or-dare-questions"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-secondary-foreground shadow-sm backdrop-blur transition hover:border-primary hover:text-primary sm:text-sm"
          >
            🎲 Truth or Dare Questions
          </Link>
        </div>
      </div>

      <HowItWorks />
      <Faq />
    </main>
  )
}
