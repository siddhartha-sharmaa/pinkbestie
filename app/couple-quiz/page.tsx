import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { QuizApp } from '@/components/quiz/quiz-app'
import { Faq } from '@/components/site/faq'
import { HowItWorks } from '@/components/site/how-it-works'

const title = 'Couple Dare Quiz 2027 💑 | How Well Does Your Partner Know You?'
const description =
  'Test your chemistry with the free Couple Dare Quiz 2027! Answer 10 fun & romantic questions, share your short link with your partner, and download your score card for Instagram Story.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Couple Quiz 2027',
    'How Well Does My Partner Know Me',
    'Boyfriend Girlfriend Quiz',
    'Couple Dare Test',
    'Romantic Compatibility Quiz',
  ],
  alternates: { canonical: '/couple-quiz' },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/couple-quiz',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: 'Couple Dare Quiz 2027' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
}

export default function CoupleQuizPage() {
  return (
    <main>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-3 pt-8 sm:px-4 sm:pt-10">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold text-primary shadow-[0_6px_20px_rgba(217,59,111,0.14)] backdrop-blur-md sm:text-sm">
            <span className="size-2 animate-pulse rounded-full bg-rose-500" aria-hidden="true" />
            Romantic Couple Edition <span aria-hidden="true">💑</span>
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
            Couple Dare Quiz <span className="text-gradient-pink">2027</span>
          </h1>
          <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Think your partner knows every little thing about you? Challenge them with 10 cozy, romantic &amp; playful
            questions and see if they score 10/10 💖
          </p>
        </div>

        <QuizApp quiz={null} data={null} mode="couple" invalidLink={false} />

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link
            href="/"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-secondary-foreground shadow-sm backdrop-blur transition hover:border-primary hover:text-primary sm:text-sm"
          >
            🧸 Classic Best Friend Quiz
          </Link>
          <Link
            href="/crush-quiz"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur transition hover:border-primary sm:text-sm"
          >
            💘 Try Flirty Crush Quiz
          </Link>
        </div>
      </div>

      <HowItWorks />
      <Faq />
    </main>
  )
}
