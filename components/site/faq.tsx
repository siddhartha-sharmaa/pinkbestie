const faqs = [
  {
    q: 'What is the Best Friend Dare Quiz?',
    a: 'It is a free "How Well Do You Know Me" friendship and crush quiz. You answer 10 fun or flirty questions about yourself, and your friends try to guess your answers. The higher the score, the closer the bond!',
  },
  {
    q: 'Do I need to sign up or log in?',
    a: 'Not at all! No account and no app download required. Just enter your name, create your quiz, and share your link.',
  },
  {
    q: 'How long does my quiz link stay active?',
    a: 'Forever! Your entire quiz is encoded right inside your link, so it never expires.',
  },
  {
    q: 'Can I swap questions or write my own?',
    a: 'Yes! You can tap "Swap Question" to pick from 50 friendly and flirty questions, edit any option, or tap "+ Write Custom Question" to add your own.',
  },
  {
    q: 'How do I share my quiz on Instagram Story?',
    a: 'Tap "Copy Invite Link", open Instagram Story, add a Link sticker, and paste your URL. You can also drop it right into your bio or DMs!',
  },
]

export function Faq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section aria-labelledby="faq-heading" className="mx-auto mt-16 max-w-3xl px-4">
      <div className="text-center">
        <p className="inline-flex rounded-full bg-white/80 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-primary shadow-sm">
          Got Questions?
        </p>
        <h2 id="faq-heading" className="mt-2.5 font-heading text-2xl font-bold md:text-3xl">
          FAQs <span aria-hidden="true">🧸</span>
        </h2>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group glass-card rounded-2xl p-4 transition duration-200 hover:border-pink-300"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold sm:text-lg">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-pink-100 text-lg font-bold text-primary transition duration-200 group-open:rotate-45 group-open:bg-primary group-open:text-white"
              >
                +
              </span>
            </summary>
            <p className="mt-3 border-t border-pink-100 pt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {item.a}
            </p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  )
}
