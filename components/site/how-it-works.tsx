const steps = [
  {
    emoji: '✍️',
    title: 'Create your quiz',
    body: 'Enter your name, pick your favorite 10 questions from our 50 fun & flirty pool (or write your own), and lock in your answers.',
    badge: 'from-pink-400 to-rose-500',
  },
  {
    emoji: '📲',
    title: 'Share your link',
    body: 'Send it on WhatsApp in one tap or copy your link to drop into your Instagram Story, DM, or bio.',
    badge: 'from-fuchsia-400 to-purple-500',
  },
  {
    emoji: '🏆',
    title: 'See who knows you best',
    body: 'Watch your friends and crush play — their scores appear right on your live Bestie Leaderboard!',
    badge: 'from-amber-400 to-rose-500',
  },
]

const tips = [
  'Plan a weekly "no phones" coffee date — real conversations and zero distractions.',
  'Celebrate the little wins too. Even a quick sweet voice note can make someone’s whole day.',
  'Never let ego win over a good bond — saying sorry first is a real green flag.',
  'Remember their favorite little things — coffee order, comfort snacks, and dream trips.',
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="mx-auto mt-16 max-w-3xl px-4">
      <div className="text-center">
        <p className="inline-flex rounded-full bg-white/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-primary shadow-sm">
          3 Easy Steps
        </p>
        <h2 id="how-heading" className="mt-2.5 text-balance font-heading text-2xl font-bold md:text-3xl">
          How It <span className="text-gradient-pink">Works</span> ✨
        </h2>
      </div>
      <ol className="mt-7 grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="glass-card flex flex-col gap-3 rounded-3xl p-5 transition duration-200 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-14px_rgba(217,59,111,0.28)]"
          >
            <div className="flex items-center justify-between">
              <span
                aria-hidden="true"
                className={`flex size-10 items-center justify-center rounded-2xl bg-gradient-to-br ${step.badge} font-heading text-lg font-bold text-white shadow-md`}
              >
                {index + 1}
              </span>
              <span aria-hidden="true" className="text-2xl">
                {step.emoji}
              </span>
            </div>
            <h3 className="font-heading text-lg font-bold text-foreground">{step.title}</h3>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">{step.body}</p>
          </li>
        ))}
      </ol>

      <div className="glass-card relative mt-10 overflow-hidden rounded-[2rem] bg-gradient-to-br from-pink-100/90 via-white/90 to-purple-100/90 p-6 sm:p-7">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 size-32 rounded-full bg-pink-300/30 blur-2xl"
        />
        <h2 className="relative font-heading text-xl font-bold md:text-2xl">
          Bestie &amp; Vibe <span className="text-gradient-pink">Tips</span> 💕
        </h2>
        <ul className="relative mt-4 grid gap-3 sm:grid-cols-2">
          {tips.map((tip) => (
            <li
              key={tip}
              className="flex gap-3 rounded-2xl border border-white/90 bg-white/75 p-3.5 text-sm leading-relaxed shadow-sm backdrop-blur"
            >
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full bg-pink-100 text-xs text-primary"
              >
                ♥
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
