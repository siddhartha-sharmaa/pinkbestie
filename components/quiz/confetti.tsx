'use client'

import { useMemo, type CSSProperties } from 'react'

const FALL_SYMBOLS = ['💖', '✨', '🧸', '💕', '🌸', '⭐', '🎀']
const BURST_SYMBOLS = ['💖', '💗', '💕', '💞', '✨']

type ConfettiProps = {
  burst: number
  count?: number
  /** `fall` rains from the top; `hearts` explodes outward from the middle of the screen. */
  variant?: 'fall' | 'hearts'
}

export function Confetti({ burst, count = 26, variant = 'fall' }: ConfettiProps) {
  const pieces = useMemo(() => {
    if (burst === 0) return []
    return Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2 + Math.random() * 0.4
      const distance = 90 + Math.random() * 110
      return {
        id: `${burst}-${index}`,
        symbol: (variant === 'hearts' ? BURST_SYMBOLS : FALL_SYMBOLS)[index % (variant === 'hearts' ? BURST_SYMBOLS : FALL_SYMBOLS).length],
        left: Math.random() * 100,
        size: variant === 'hearts' ? 18 + Math.random() * 14 : 14 + Math.random() * 18,
        delay: Math.random() * (variant === 'hearts' ? 0.12 : 0.35),
        duration: variant === 'hearts' ? 0.8 + Math.random() * 0.5 : 1.3 + Math.random() * 1.1,
        spin: (Math.random() > 0.5 ? 1 : -1) * (variant === 'hearts' ? 40 + Math.random() * 80 : 180 + Math.random() * 360),
        dx: Math.cos(angle) * distance,
        dy: Math.sin(angle) * distance - 40,
      }
    })
  }, [burst, count, variant])

  if (pieces.length === 0) return null

  return (
    <div key={burst} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className={variant === 'hearts' ? 'burst-piece' : 'confetti-piece'}
          style={
            {
              ...(variant === 'fall' ? { left: `${piece.left}%` } : {}),
              fontSize: `${piece.size}px`,
              '--delay': `${piece.delay}s`,
              '--duration': `${piece.duration}s`,
              '--spin': `${piece.spin}deg`,
              '--dx': `${piece.dx}px`,
              '--dy': `${piece.dy}px`,
            } as CSSProperties
          }
        >
          {piece.symbol}
        </span>
      ))}
    </div>
  )
}
