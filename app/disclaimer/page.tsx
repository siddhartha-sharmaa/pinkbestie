import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/content-page'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Best Friend Dare Quiz disclaimer — this quiz is for entertainment purposes only.',
  alternates: { canonical: '/disclaimer' },
}

export default function DisclaimerPage() {
  return (
    <ContentPage title="Disclaimer">
      <p>
        Best Friend Dare Quiz is made purely for fun and entertainment. Quiz scores and result titles like &quot;Soulmate
        Bestie&quot; or &quot;Stranger Alert&quot; are light-hearted and should not be taken seriously or used to judge
        any real friendship.
      </p>
      <h2>User-generated content</h2>
      <p>
        Custom questions and answers are written by users and stored only inside their share links. We are not
        responsible for any content created or shared by users.
      </p>
      <h2>External links and ads</h2>
      <p>
        This website may contain links to external sites and third-party advertisements. We do not control and are not
        responsible for the content or practices of those sites.
      </p>
      <h2>No warranties</h2>
      <p>
        The service is provided &quot;as is&quot; without warranties of any kind. By using this website, you agree to
        this disclaimer.
      </p>
    </ContentPage>
  )
}
