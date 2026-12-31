import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/content-page'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Best Friend Dare Quiz privacy policy — how we handle data, cookies and third-party advertising.',
  alternates: { canonical: '/privacy-policy' },
}

export default function PrivacyPolicyPage() {
  return (
    <ContentPage title="Privacy Policy">
      <p>Last updated: December 2026</p>
      <p>
        Your privacy matters to us. This policy explains what information Best Friend Dare Quiz (&quot;we&quot;,
        &quot;us&quot;) collects and how it is used.
      </p>
      <h2>Information we collect</h2>
      <p>
        We do not operate a user database. The name, questions and answers you enter while creating a quiz are encoded
        directly into the share link you generate. Anyone with that link can see that information, so please avoid
        entering sensitive personal details.
      </p>
      <h2>Cookies and analytics</h2>
      <p>
        We may use privacy-friendly analytics to understand aggregate traffic (such as page views). This data does not
        personally identify you.
      </p>
      <h2>Third-party advertising</h2>
      <p>
        We may use Google AdSense to display ads. Third-party vendors, including Google, use cookies to serve ads based
        on your prior visits to this and other websites. Google&apos;s use of advertising cookies enables it and its
        partners to serve ads based on your visits. You may opt out of personalised advertising by visiting{' '}
        <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
          Google Ads Settings
        </a>
        .
      </p>
      <h2>Children&apos;s privacy</h2>
      <p>This site is intended for a general audience and does not knowingly collect data from children under 13.</p>
      <h2>Contact</h2>
      <p>
        Questions about this policy? Send us a message on Instagram at{' '}
        <a
          href="https://www.instagram.com/pinkbestie.app?jplx=MTN5Z2RsbmN3M293NA=="
          target="_blank"
          rel="noopener noreferrer"
        >
          @pinkbestie.app
        </a>
        .
      </p>
    </ContentPage>
  )
}
