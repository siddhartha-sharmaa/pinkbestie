'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const MENU_ITEMS = [
  { href: '/', label: 'Best Friend Quiz', emoji: '🧸' },
  { href: '/best-friend-quiz-whatsapp', label: 'WhatsApp Bestie Quiz', emoji: '💬' },
  { href: '/hindi-friendship-quiz', label: 'Hindi Friendship Quiz', emoji: '🇮🇳' },
  { href: '/crush-quiz', label: 'Flirty Crush Quiz', emoji: '💘' },
  { href: '/couple-quiz', label: 'Couple Dare Quiz', emoji: '💑' },
  { href: '/best-friend-questions', label: '50+ Quiz Questions', emoji: '📝' },
  { href: '/truth-or-dare-questions', label: 'Truth or Dare', emoji: '🎲' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const showBack = pathname !== '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 shadow-[0_6px_24px_rgba(217,59,111,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2">
          {showBack && (
            <Link
              href="/"
              aria-label="Back to Create Quiz"
              title="Back to Create Quiz"
              className="flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white/95 text-primary shadow-sm transition hover:-translate-x-0.5 hover:border-primary hover:bg-pink-50 focus-visible:outline-2"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/"
            className="group flex min-w-0 items-center gap-2.5 rounded-full pr-2 transition hover:opacity-90 focus-visible:outline-2"
          >
            <span className="rounded-full bg-gradient-to-tr from-pink-300 via-rose-200 to-purple-200 p-0.5 shadow-sm transition group-hover:scale-105 group-hover:rotate-3">
              <Image
                src="/images/teddy.jpg"
                alt=""
                width={36}
                height={36}
                className="size-9 shrink-0 rounded-full object-cover ring-2 ring-white"
                priority
              />
            </span>
            <span className="truncate font-heading text-base font-bold text-foreground sm:text-lg">
              Bestie <span className="text-gradient-pink">Dare</span> <span aria-hidden="true">🧸</span>
            </span>
          </Link>
        </div>

        <div className="relative flex shrink-0 items-center gap-2" ref={menuRef}>
          <Link
            href="/#game"
            className="btn-glossy shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-sm sm:px-5"
          >
            Create Quiz <span aria-hidden="true">✨</span>
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open quiz menu'}
            className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white/95 text-primary shadow-sm transition hover:border-primary hover:bg-pink-50 focus-visible:outline-2"
          >
            {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>

          {menuOpen && (
            <nav
              aria-label="Quiz modes"
              className="glass-card animate-pop absolute right-0 top-13 z-40 w-60 rounded-3xl p-2 shadow-[0_18px_40px_rgba(217,59,111,0.22)]"
            >
              <p className="px-3 pb-1.5 pt-1 text-[11px] font-extrabold uppercase tracking-wider text-muted-foreground">
                Explore Quizzes
              </p>
              <ul className="flex flex-col gap-1">
                {MENU_ITEMS.map((item) => {
                  const active = pathname === item.href
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-2.5 rounded-2xl px-3 py-2.5 text-sm font-bold transition',
                          active
                            ? 'bg-pink-100/90 text-primary shadow-xs'
                            : 'text-foreground hover:bg-pink-50 hover:text-primary',
                        )}
                      >
                        <span className="text-base" aria-hidden="true">
                          {item.emoji}
                        </span>
                        <span>{item.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          )}
        </div>
      </div>
    </header>
  )
}
