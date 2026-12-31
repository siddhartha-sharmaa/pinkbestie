const FLOATERS = [
  { symbol: '💖', left: '5%', top: '13%', size: 'text-2xl', delay: '0s', kind: 'drift' },
  { symbol: '✨', left: '84%', top: '9%', size: 'text-xl', delay: '0.8s', kind: 'twinkle' },
  { symbol: '🎀', left: '90%', top: '33%', size: 'text-2xl', delay: '1.6s', kind: 'drift' },
  { symbol: '💕', left: '4%', top: '45%', size: 'text-xl', delay: '2.4s', kind: 'drift' },
  { symbol: '✨', left: '13%', top: '69%', size: 'text-2xl', delay: '0.4s', kind: 'twinkle' },
  { symbol: '🎀', left: '78%', top: '71%', size: 'text-xl', delay: '3s', kind: 'drift' },
  { symbol: '💗', left: '91%', top: '87%', size: 'text-2xl', delay: '1.2s', kind: 'drift' },
  { symbol: '✨', left: '49%', top: '91%', size: 'text-xl', delay: '2s', kind: 'twinkle' },
  { symbol: '🌸', left: '22%', top: '24%', size: 'text-lg', delay: '1.4s', kind: 'drift' },
  { symbol: '💜', left: '72%', top: '19%', size: 'text-lg', delay: '2.1s', kind: 'drift' },
] as const

const BOKEH = [
  { left: '-10%', top: '-4%', size: 'size-80', color: 'bg-pink-300/45' },
  { left: '66%', top: '18%', size: 'size-72', color: 'bg-purple-300/35' },
  { left: '-6%', top: '52%', size: 'size-72', color: 'bg-fuchsia-200/45' },
  { left: '60%', top: '72%', size: 'size-80', color: 'bg-rose-200/50' },
  { left: '30%', top: '38%', size: 'size-64', color: 'bg-amber-100/45' },
] as const

export function BackgroundDecor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[linear-gradient(160deg,#FFF5F8_0%,#FCE7F3_42%,#F5E8FF_78%,#FFF0F6_100%)]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(#f472b6_0.9px,transparent_0.9px)] opacity-[0.14] [background-size:22px_22px]" />
      {BOKEH.map((glow) => (
        <span
          key={`${glow.left}-${glow.top}`}
          className={`absolute rounded-full blur-3xl ${glow.size} ${glow.color}`}
          style={{ left: glow.left, top: glow.top }}
        />
      ))}
      {FLOATERS.map((item, index) => (
        <span
          key={index}
          className={`absolute select-none opacity-65 drop-shadow-sm ${item.size} ${item.kind === 'drift' ? 'animate-drift' : 'animate-twinkle'}`}
          style={{ left: item.left, top: item.top, animationDelay: item.delay }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  )
}
