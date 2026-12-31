import type { Metadata } from 'next'
import { QuizApp } from '@/components/quiz/quiz-app'
import { Faq } from '@/components/site/faq'
import { HowItWorks } from '@/components/site/how-it-works'
import { MAX_NAME, decodeQuiz } from '@/lib/quiz-codec'
import { loadQuiz } from '@/lib/quiz-store'

type PageProps = { params: Promise<{ id: string }> }

async function readShortQuiz(params: PageProps['params']) {
  const { id } = await params
  const encoded = await loadQuiz(id)
  return { id, encoded, quiz: decodeQuiz(encoded) }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id, quiz } = await readShortQuiz(params)
  if (!quiz) return {}
  const title = `${quiz.name}'s Best Friend Dare 🧸💖`
  const description = `${quiz.name} dared you to take their quiz! 10 fun & flirty questions — let's see your rank on ${quiz.name}'s Bestie Leaderboard 👀✨`
  const image = {
    url: `/api/og?n=${encodeURIComponent(quiz.name.slice(0, MAX_NAME))}`,
    width: 1200,
    height: 630,
    alt: `${quiz.name} sent you a Best Friend Dare`,
  }
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/q/${id}` },
    robots: { index: false, follow: true },
    openGraph: { title, description, url: `/q/${id}`, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

export default async function ShortQuizPage({ params }: PageProps) {
  const { id, encoded, quiz } = await readShortQuiz(params)

  return (
    <main>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-3 pt-8 sm:px-4 sm:pt-10">
        <QuizApp
          key={id}
          quiz={quiz}
          data={encoded}
          quizIdOverride={quiz ? id : null}
          invalidLink={!quiz}
        />
      </div>

      <HowItWorks />
      <Faq />
    </main>
  )
}
