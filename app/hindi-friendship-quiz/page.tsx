import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { QuizApp } from '@/components/quiz/quiz-app'
import { HowItWorks } from '@/components/site/how-it-works'

const title = 'Hindi Friendship Quiz 2027 🇮🇳💖 | Dosti Test & Best Friend Dare'
const description =
  'Apne dosto ke liye free Hindi & Hinglish Friendship Quiz 2027 banao! 10 mazedaar dosti sawal chuno, WhatsApp Status ya Instagram Story par link share karo, aur dekho kaun hai aapka asli best friend.'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Hindi Friendship Quiz 2027',
    'Dosti Test Quiz Hindi',
    'Best Friend Dare Quiz in Hindi',
    'Dost Mujhe Kitna Janta Hai Quiz',
    'WhatsApp Dosti Quiz Link',
    'Hinglish Best Friend Quiz',
  ],
  alternates: { canonical: '/hindi-friendship-quiz' },
  openGraph: {
    type: 'website',
    title,
    description,
    url: '/hindi-friendship-quiz',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: 'Hindi Friendship Quiz 2027 — Dosti Test' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
}

const HINDI_QUESTIONS = [
  'Mera sabse favourite street food kya hai? (Momos, Golgappe, Chai-Samosa ya Maggi)',
  'Agar mujhe raat ko 2 baje bhook lage toh main kya order karunga/karungi?',
  'Mera go-to comfort movie ya Bollywood gaana kaunsa hai?',
  'Main WhatsApp par reply karne me kaisa/kaisi hoon? (Instant, Late ya Seen-zone)',
  'Mujhe gussa aane par sabse jaldi kaunsi cheez shant karti hai?',
  'Mera dream vacation spot kaunsa hai? (Goa, Manali, Ladakh ya Maldives)',
  'Chai ya Coffee — main kis team me hoon?',
  'College ya school ke time meri sabse famous aadat kya thi?',
  'Agar mujhe 1 crore mil jaaye toh sabse pehle kya kharidunga/kharidungi?',
  'Mera sabse bada pet peeve (jis cheez se turant chidh hoti hai) kya hai?',
  'Weekend par mera ideal plan kya hota hai? (Sona, Outing, Netflix ya Long Drive)',
  'Main kis cheez par sabse zyada paise kharch karta/karti hoon?',
  'Mera secret talent kya hai jo kam logo ko pata hai?',
  'Agar hum dono kisi trip par jaaye toh late kaun hoga?',
  'Mujhe kaunsa season sabse zyada pasand hai? (Sardi, Baarish ya Garmi)',
  'Mera sabse zyada use hone wala emoji kaunsa hai?',
  'Kisi naye insaan me main sabse pehle kya notice karta/karti hoon?',
  'Mera biggest fear (dar) kis cheez se hai?',
  'Agar main kisi problem me phas jaun toh sabse pehle kisko call karunga/karungi?',
  'Meri dosti me sabse cute ya funny quality kya hai?',
]

const HINDI_FAQS = [
  {
    q: 'Hindi Friendship Quiz kaise banaye?',
    a: 'Upar diye gaye box me apna naam likho, 10 sawal select karo (ya apne khud ke Hindi/Hinglish sawal likho), aur Create Quiz par click karo. 60 seconds me aapka shareable link ready ho jayega!',
  },
  {
    q: 'Kya yeh Dosti Test WhatsApp aur Instagram Story par chalega?',
    a: 'Haan! Aapko ek clean aur short link milta hai jise aap seedha WhatsApp Status, bestie group chat, ya Instagram Story link sticker me paste kar sakte ho.',
  },
  {
    q: 'Kya iske liye login ya app download karna padta hai?',
    a: 'Bilkul nahi! PinkBestie 100% free hai aur bina kisi login, email, ya app install ke browser me instantly kaam karta hai.',
  },
  {
    q: 'Dosto ke scores kahan dikhenge?',
    a: 'Jaise hi aapka koi dost quiz complete karega, unka naam aur score out of 10 aapke live Bestie Leaderboard par turant update ho jayega.',
  },
]

export default function HindiFriendshipQuizPage() {
  return (
    <main>
      <div className="mx-auto flex max-w-3xl flex-col items-center px-3 pt-8 sm:px-4 sm:pt-10">
        <div className="flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold text-primary shadow-[0_6px_20px_rgba(217,59,111,0.14)] backdrop-blur-md sm:text-sm">
            <span className="size-2 animate-pulse rounded-full bg-rose-500" aria-hidden="true" />
            Hindi &amp; Hinglish Dosti Edition <span aria-hidden="true">🇮🇳💖</span>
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
            Hindi Friendship Quiz <span className="text-gradient-pink">2027</span>
          </h1>
          <p className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Dekho aapka best friend aapko sach me kitna jaanta hai 👀 Apna free Dosti Dare Quiz banao, WhatsApp par
            bhejo, aur live leaderboard par asli bestie ka naam dekho!
          </p>
        </div>

        <QuizApp quiz={null} data={null} mode="default" invalidLink={false} />

        <section className="glass-card mt-10 w-full rounded-[2rem] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            20 Popular Hindi &amp; Hinglish Dosti Quiz Questions <span aria-hidden="true">📝</span>
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Apne quiz me custom Hindi sawal daalne hain? Neeche diye gaye trending Hinglish questions copy karke apna
            personal Dosti Test banao:
          </p>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2">
            {HINDI_QUESTIONS.map((question, idx) => (
              <li
                key={idx}
                className="flex gap-3 rounded-2xl border border-pink-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
              >
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-pink-100 font-heading text-xs font-bold text-primary">
                  {idx + 1}
                </span>
                <span className="font-semibold text-foreground">{question}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="glass-card mt-8 w-full rounded-[2rem] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-foreground">
            Aksar Puche Jaane Wale Sawal (FAQ) <span aria-hidden="true">💬</span>
          </h2>
          <div className="mt-5 space-y-3">
            {HINDI_FAQS.map((item) => (
              <div key={item.q} className="rounded-2xl border border-pink-100 bg-white/80 p-4 shadow-sm">
                <h3 className="font-heading text-base font-bold text-foreground">{item.q}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Link
            href="/best-friend-quiz-whatsapp"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur transition hover:border-primary sm:text-sm"
          >
            💬 WhatsApp Best Friend Quiz
          </Link>
          <Link
            href="/crush-quiz"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-primary shadow-sm backdrop-blur transition hover:border-primary sm:text-sm"
          >
            💘 Flirty Crush Quiz
          </Link>
          <Link
            href="/couple-quiz"
            className="rounded-full border border-white/90 bg-white/80 px-4 py-2 text-xs font-extrabold text-secondary-foreground shadow-sm backdrop-blur transition hover:border-primary hover:text-primary sm:text-sm"
          >
            💑 Couple Dare Quiz
          </Link>
        </div>
      </div>

      <HowItWorks />
    </main>
  )
}
