import type { Metadata } from 'next'
import Link from 'next/link'

const title = '60+ Best Truth or Dare Questions for Friends & Crush (2027) 🎲'
const description =
  'Explore 60+ funny, spicy, and flirty Truth or Dare questions for best friends, WhatsApp chats, sleepovers, and crushes — plus create a free Best Friend Dare Quiz in seconds!'

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'Truth or Dare Questions 2027',
    'Truth or Dare Questions for Best Friends',
    'Funny Truth or Dare for WhatsApp',
    'Flirty Truth or Dare Questions for Crush',
    'Truth or Dare for Couples',
    'Best Friend Dare Ideas',
  ],
  alternates: { canonical: '/truth-or-dare-questions' },
  openGraph: {
    type: 'article',
    title,
    description,
    url: '/truth-or-dare-questions',
    images: [{ url: '/api/og', width: 1200, height: 630, alt: '60+ Best Truth or Dare Questions for Friends & Crush' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/api/og'] },
}

const FUNNY_TRUTHS = [
  'What is the weirdest thing you have ever Googled at 2 AM?',
  'Who in our friend group would survive the longest in a zombie apocalypse — and who would panic first?',
  'What is the most embarrassing text you accidentally sent to the wrong person?',
  'Have you ever pretended your phone died just to avoid replying to someone?',
  'What is one song on your playlist you would never play out loud on aux?',
  'What is the pettiest reason you ever unfollowed or muted someone?',
  'Which friend here takes the longest to get ready for a hangout?',
  'Have you ever stalked someone on Instagram and accidentally liked an old photo?',
  'What is the dumbest lie you told as a kid that you still remember?',
  'If we swapped phones for 10 minutes, which app would you delete first?',
  'What is a food combination you secretly love that everyone else thinks is gross?',
  'Who was your very first fictional or celebrity crush?',
  'Have you ever practiced an argument in the shower and still lost in real life?',
  'What is the longest you have gone without washing your hair?',
  'What is one habit you have that nobody in this group knows about?',
  'Have you ever faked being sick to skip school, college, or plans?',
  'What is the most dramatic thing you did just to get someone’s attention?',
  'Which photo in your camera roll would be the hardest to explain?',
  'Have you ever talked about someone while forgetting they were in the same group chat?',
  'What is your most irrational fear that makes zero sense?',
]

const WILD_DARES = [
  'Send a voice note singing the chorus of the last song you listened to.',
  'Change your WhatsApp About/Bio to "Professional Napper 🧸" for the next 2 hours.',
  'Share the 5th photo in your gallery with zero context.',
  'Text your 3rd recent chat "I have a confession…" and wait 2 minutes before saying "I forgot."',
  'Record a 10-second dramatic movie monologue using only emojis from your recent list.',
  'Let the group pick a funny profile picture for you for the next 30 minutes.',
  'Type your next 3 messages using only your nose.',
  'Send a screenshot of your screen time report from today.',
  'Post a link to your PinkBestie Best Friend Quiz on your WhatsApp Status right now.',
  'Speak in a fake accent for the next two rounds of the game.',
  'Give a brutally honest 3-word review of everyone playing.',
  'Drop your funniest childhood photo in the chat.',
  'Message your best friend "We need to talk" and immediately follow up with "about momos."',
  'Do your best impression of a celebrity until someone guesses who it is.',
  'Read out the last 5 searches in your YouTube or Instagram search bar.',
  'Make up a 2-line rap about the person sitting to your left (or last to text).',
  'Compliment the person who dared you in the most over-the-top poetic way possible.',
  'Send an emoji-only story of your week and let everyone guess what happened.',
  'Try to say a tongue twister 3 times fast in a voice note without laughing.',
  'Take a 0.5x wide-angle selfie right now and drop it in the group.',
]

const FLIRTY_TRUTH_OR_DARE = [
  'Truth: What was your honest first impression of me?',
  'Truth: What is your #1 green flag in someone you like?',
  'Truth: Have you ever re-read our old chats just because they made you smile?',
  'Truth: What is your idea of a 10/10 late-night hangout or dream date?',
  'Truth: Do you prefer sweet good-morning texts or chaotic 2 AM conversations?',
  'Truth: What is one small thing someone does that instantly gives you butterflies?',
  'Truth: Are you more of a "make the first move" person or a "drop subtle hints" person?',
  'Truth: Which song reminds you of your crush right now?',
  'Truth: What is the cutest compliment you have ever received?',
  'Truth: Have you ever stayed up late just hoping a specific person would text?',
  'Dare: Rate our vibe together from 1 to 10 — and explain why.',
  'Dare: Send your cutest candid selfie (no filters allowed!).',
  'Dare: Describe your ideal date using only 4 emojis.',
  'Dare: Give me a nickname you actually have to use for the rest of the day.',
  'Dare: Take my Flirty Crush Quiz and send a screenshot of your score.',
  'Dare: Tell me one thing you have been wanting to ask me all week.',
  'Dare: Pick a song you think matches my personality and share the link.',
  'Dare: Send a 5-second voice note saying "You are officially my favorite person today."',
  'Dare: Write a one-line cheesy pickup line — extra points if it actually works.',
  'Dare: Confess one tiny thing you like about the person asking this dare.',
]

export default function TruthOrDareQuestionsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="text-center">
        <p className="inline-flex rounded-full border border-white/90 bg-white/85 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-primary shadow-sm">
          2027 Party &amp; Chat Edition 🎲
        </p>
        <h1 className="mt-3 text-balance font-heading text-3xl font-bold leading-tight sm:text-5xl">
          60+ Best <span className="text-gradient-pink">Truth or Dare Questions</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          Need funny, chaotic, or flirty Truth or Dare questions for your bestie group chat, sleepover, or crush? Pick
          your favorites below — or turn the vibe into a live Best Friend Dare Quiz!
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
          20 Funny Truth Questions for Best Friends <span aria-hidden="true">🤭</span>
        </h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {FUNNY_TRUTHS.map((q, idx) => (
            <li
              key={idx}
              className="flex gap-3 rounded-2xl border border-pink-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-pink-100 font-heading text-xs font-bold text-primary">
                {idx + 1}
              </span>
              <span className="font-semibold text-foreground">{q}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="glass-card mt-8 rounded-[2rem] p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          20 Fun Dares for WhatsApp &amp; Hangouts <span aria-hidden="true">🔥</span>
        </h2>
        <ol start={21} className="mt-5 grid gap-3 sm:grid-cols-2">
          {WILD_DARES.map((q, idx) => (
            <li
              key={idx}
              className="flex gap-3 rounded-2xl border border-rose-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-rose-100 font-heading text-xs font-bold text-primary">
                {idx + 21}
              </span>
              <span className="font-semibold text-foreground">{q}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="glass-card mt-8 rounded-[2rem] p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          20 Flirty Truth or Dare Questions for Crush &amp; Couples <span aria-hidden="true">💘</span>
        </h2>
        <ol start={41} className="mt-5 grid gap-3 sm:grid-cols-2">
          {FLIRTY_TRUTH_OR_DARE.map((q, idx) => (
            <li
              key={idx}
              className="flex gap-3 rounded-2xl border border-purple-100 bg-white/80 p-3.5 text-sm leading-relaxed shadow-sm"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-purple-100 font-heading text-xs font-bold text-primary">
                {idx + 41}
              </span>
              <span className="font-semibold text-foreground">{q}</span>
            </li>
          ))}
        </ol>
      </section>

      <div className="glass-card mt-10 rounded-[2rem] bg-gradient-to-br from-pink-100/90 via-white/90 to-purple-100/90 p-7 text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">Want an even faster game night? 🎉</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground sm:text-base">
          Build a 10-question Best Friend Dare Quiz, share your short link on WhatsApp or Instagram Story, and watch
          your friends battle for #1 on the live scoreboard!
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <Link href="/#game" className="btn-glossy inline-flex rounded-full px-7 py-3.5 text-base">
            Start My Quiz Now 💖
          </Link>
          <Link
            href="/best-friend-quiz-whatsapp"
            className="rounded-full border-2 border-pink-200 bg-white/90 px-5 py-3 text-sm font-bold text-primary shadow-sm transition hover:border-primary"
          >
            WhatsApp Quiz Mode 💬
          </Link>
        </div>
      </div>
    </main>
  )
}
