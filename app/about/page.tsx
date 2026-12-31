import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/content-page'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'The story behind Best Friend Dare Quiz — a cute, free friendship and crush quiz for besties.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <ContentPage title="About Us 🧸">
      <p>
        Best Friend Dare Quiz is a free, cute, and fun friendship &amp; crush quiz packed with 50 friendly and playfully
        flirty questions — from late-night habits and comfort foods to green flags and dream dates!
      </p>
      <h2>Our mission</h2>
      <p>
        To celebrate real connections. We want you and your favorite people to share a laugh, spark cute conversations,
        and see who truly knows you inside out.
      </p>
      <h2>Privacy first</h2>
      <p>
        We do not store your personal quiz answers in a database. Your quiz is encoded directly inside your share link,
        so your details stay with the people you share it with.
      </p>
      <h2>Always free</h2>
      <p>
        No login, no app download required. To keep the site free for everyone, we may display ads in the future.
      </p>
    </ContentPage>
  )
}
