import Link from 'next/link'

const INSTAGRAM_URL = 'https://www.instagram.com/pinkbestie.app?jplx=MTN5Z2RsbmN3M293NA=='

const infoLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/disclaimer', label: 'Disclaimer' },
  { href: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-white/80 bg-white/70 shadow-[0_-6px_30px_rgba(217,59,111,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-8 text-center">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {infoLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-flex rounded-full px-3.5 py-1.5 text-sm font-bold text-secondary-foreground transition hover:bg-pink-100/80 hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-pink-100/90 px-3.5 py-1.5 text-sm font-bold text-primary transition hover:bg-primary hover:text-white"
              >
                <svg
                  className="size-4 shrink-0"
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
                @pinkbestie.app
              </a>
            </li>
          </ul>
        </nav>

        <p className="text-sm font-medium text-muted-foreground">
          {'Made with 💖 for besties everywhere · © '}
          {new Date().getFullYear()}{' '}
          <span className="font-heading font-semibold text-foreground">Best Friend Dare Quiz</span>
        </p>
      </div>
    </footer>
  )
}
