import type { Metadata } from 'next'
import Image from 'next/image'
import { QuizApp } from '@/components/quiz/quiz-app'
import { Faq } from '@/components/site/faq'
import { HowItWorks } from '@/components/site/how-it-works'
import { MAX_NAME, decodeQuiz, getSiteUrl } from '@/lib/quiz-codec'

type PageProps = { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }

async function readQuiz(searchParams: PageProps['searchParams']) {
  const { d } = await searchParams
  const data = typeof d === 'string' ? d : null
  return { data, quiz: decodeQuiz(data) }
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { quiz } = await readQuiz(searchParams)
  if (!quiz) return {}
  const title = `${quiz.name}'s Best Friend Dare 🧸💖`
  const description = `${quiz.name} dared you to take their quiz! Let's see how well you know them — Certified Soulmate or Mystery Stranger? 😂`
  const image = {
    url: `/api/og?n=${encodeURIComponent(quiz.name.slice(0, MAX_NAME))}`,
    width: 1200,
    height: 630,
    alt: `${quiz.name} sent you a Best Friend Dare`,
  }
  return {
    title: { absolute: title },
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

export default async function HomePage({ searchParams }: PageProps) {
  const { data, quiz } = await readQuiz(searchParams)
  const siteUrl = getSiteUrl()
  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Best Friend Dare Quiz 2027',
    url: siteUrl,
    applicationCategory: 'EntertainmentApplication',
    operatingSystem: 'All',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Create a free Best Friend or Flirty Crush Dare Quiz from 50 fun questions, share a clean short link, download your Instagram Story score card, and track friends on a live leaderboard.',
  }

  return (
    <main>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-3 pt-8 sm:px-4 sm:pt-10">
        {!quiz && (
          <div className="flex flex-col items-center text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold text-primary shadow-[0_6px_20px_rgba(217,59,111,0.14)] backdrop-blur-md sm:text-sm">
              <span className="size-2 animate-pulse rounded-full bg-rose-500" aria-hidden="true" />
              100% Viral Friendship &amp; Crush Test <span aria-hidden="true">✨</span>
            </p>

            <div className="relative mt-6">
              <span
                aria-hidden="true"
                className="absolute -left-4 top-2 flex size-9 animate-float items-center justify-center rounded-full bg-white/95 text-lg shadow-[0_6px_16px_rgba(217,59,111,0.2)] ring-2 ring-pink-100"
                style={{ animationDelay: '0.4s' }}
              >
                💖
              </span>
              <span
                aria-hidden="true"
                className="absolute -right-3 bottom-3 flex size-9 animate-float items-center justify-center rounded-full bg-white/95 text-lg shadow-[0_6px_16px_rgba(168,85,247,0.2)] ring-2 ring-purple-100"
                style={{ animationDelay: '1.2s' }}
              >
                ✨
              </span>
              <div className="rounded-full bg-gradient-to-tr from-pink-300 via-white to-purple-200 p-2 shadow-[0_14px_50px_rgba(244,114,182,0.48)] ring-4 ring-white/90">
                <Image
                  src="/images/teddy.jpg"
                  alt="Cute teddy bear hugging a pink heart"
                  width={168}
                  height={168}
                  priority
                  className="size-32 animate-float rounded-full object-cover sm:size-40"
                />
              </div>
            </div>

            <h1 className="mt-6 text-balance font-heading text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Best Friend Dare Quiz <span className="text-gradient-pink">2027</span>
            </h1>
            <p className="mt-3 max-w-md text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              How well do your friends (or your crush 👀) really know you? Pick from 50 fun &amp; flirty questions, share
              your link, and find your true Soulmate 💖
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-secondary-foreground">
              <span className="rounded-full border border-white/80 bg-white/75 px-3 py-1 shadow-sm backdrop-blur">
                🎁 100% Free
              </span>
              <span className="rounded-full border border-white/80 bg-white/75 px-3 py-1 shadow-sm backdrop-blur">
                🔒 No Login
              </span>
              <span className="rounded-full border border-white/80 bg-white/75 px-3 py-1 shadow-sm backdrop-blur">
                💘 50 Fun &amp; Flirty Questions
              </span>
            </div>
          </div>
        )}

        <QuizApp key={data ?? 'new'} quiz={quiz} data={data} invalidLink={Boolean(data) && !quiz} />
      </div>

      <HowItWorks />
      <Faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />
    </main>
  )
}
