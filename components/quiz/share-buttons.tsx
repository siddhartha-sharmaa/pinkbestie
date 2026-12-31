'use client'

import { useEffect, useRef, useState } from 'react'
import { Camera, Check, ClipboardCopy, MessageCircle, Share2 } from 'lucide-react'
import { copyText, useToast } from './use-toast'

type ShareButtonsProps = {
  link: string
}

const SHARE_TITLE = 'Best Friend Dare 2027'

function buildInviteMessage(url: string) {
  return (
    'Let’s see how well you really know me! 🧸💖\n' +
    'I just made my Best Friend Dare Quiz ✨\n' +
    'If you’re really my favorite person, try scoring 10/10 👇🎀\n' +
    url
  )
}

function isMobileDevice() {
  const ua = navigator.userAgent
  return /Android|iPhone|iPad|iPod/i.test(ua) || (ua.includes('Mac') && navigator.maxTouchPoints > 1)
}

export function ShareButtons({ link: url }: ShareButtonsProps) {
  const { show, toast } = useToast()
  const [linkCopied, setLinkCopied] = useState(false)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  useEffect(() => {
    const pending = timers.current
    return () => pending.forEach(clearTimeout)
  }, [])

  const later = (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms))
  }

  const inviteMessage = buildInviteMessage(url)
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(inviteMessage)}`

  const openInstagram = () => {
    if (!isMobileDevice()) {
      window.open('https://instagram.com', '_blank', 'noopener,noreferrer')
      return
    }
    window.location.href = 'instagram://direct-inbox'
    later(() => {
      if (document.visibilityState === 'visible') window.location.href = 'https://instagram.com'
    }, 1200)
  }

  const handleInstagramDm = () => {
    // Start the share sheet in the same tick as the click so iOS keeps the user gesture.
    const copying = copyText(inviteMessage)
    const canShare = isMobileDevice() && typeof navigator.share === 'function'
    const sharing = canShare
      ? navigator.share({ title: SHARE_TITLE, text: inviteMessage, url }).then(
          () => true,
          () => false,
        )
      : Promise.resolve(false)

    void copying.then((ok) => {
      show(
        ok
          ? 'Message & Link Copied! Paste it in Instagram DM or Story 💌'
          : 'Could not copy automatically — please copy the link manually',
      )
    })

    void sharing.then((shared) => {
      if (shared) return
      later(openInstagram, 400)
    })
  }

  const handleCopyLink = async () => {
    const ok = await copyText(url)
    if (!ok) {
      show('Could not copy automatically — please copy the link manually')
      return
    }
    setLinkCopied(true)
    later(() => setLinkCopied(false), 2000)
  }

  const handleMoreApps = async () => {
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({ title: SHARE_TITLE, text: inviteMessage, url })
        return
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    const ok = await copyText(inviteMessage)
    show(
      ok
        ? 'Copied! Paste it on Snapchat, Telegram, or anywhere 💌'
        : 'Could not copy automatically — please copy the link manually',
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-whatsapp flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-base"
      >
        <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
        Share on WhatsApp
      </a>

      <button
        type="button"
        onClick={handleInstagramDm}
        className="btn-insta flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-center text-base leading-tight"
      >
        <Camera className="size-5 shrink-0" aria-hidden="true" />
        Send on Instagram DM 💌
      </button>

      <button
        type="button"
        onClick={handleCopyLink}
        aria-live="polite"
        className="flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-pink-300 bg-card px-4 py-3 text-center text-base font-bold leading-tight text-foreground transition-colors hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-400"
      >
        {linkCopied ? (
          <Check className="size-5 shrink-0" aria-hidden="true" />
        ) : (
          <ClipboardCopy className="size-5 shrink-0" aria-hidden="true" />
        )}
        {linkCopied ? 'Link Copied! ✅' : 'Copy Invite Link 📋'}
      </button>

      <button
        type="button"
        onClick={handleMoreApps}
        className="btn-more flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-center text-base leading-tight"
      >
        <Share2 className="size-5 shrink-0" aria-hidden="true" />
        More Apps (Snapchat / Telegram)
      </button>
      {toast}
    </div>
  )
}
