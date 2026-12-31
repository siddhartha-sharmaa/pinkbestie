import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/content-page'

const INSTAGRAM_URL = 'https://www.instagram.com/pinkbestie.app?jplx=MTN5Z2RsbmN3M293NA=='

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Reach out to Best Friend Dare Quiz on Instagram (@pinkbestie.app) for feedback, question ideas, or support.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <ContentPage title="Contact Us 💌">
      <p>
        Have a suggestion, a fun new question idea, or ran into an issue? Send us a DM on our official Instagram page —
        we&apos;d love to hear from you!
      </p>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-insta inline-flex w-fit items-center gap-2.5 rounded-full px-6 py-3.5 text-base text-white! no-underline!"
      >
        <svg
          className="size-5 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
        DM @pinkbestie.app on Instagram
      </a>
      <p>Follow us for new question drops, cute story templates, and updates. We usually reply within 1–2 days!</p>
    </ContentPage>
  )
}
