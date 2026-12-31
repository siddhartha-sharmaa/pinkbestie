type StoryCardInput = {
  creatorName: string
  playerName: string
  score: number
  total: number
  tierTitle: string
  tierEmoji: string
  tierMessage: string
  siteHost: string
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/)
  const lines: string[] = []
  let line = ''

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate
    } else {
      if (line) lines.push(line)
      line = word
    }
  }
  if (line) lines.push(line)
  return lines
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = src
  })
}

export async function generateStoryCardBlob(input: StoryCardInput): Promise<Blob | null> {
  const width = 1080
  const height = 1920
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) return null

  // 1. Dreamy pastel gradient background
  const bg = ctx.createLinearGradient(0, 0, width, height)
  bg.addColorStop(0, '#FFF1F6')
  bg.addColorStop(0.45, '#FCE7F3')
  bg.addColorStop(0.8, '#F3E8FF')
  bg.addColorStop(1, '#FFEBF3')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, width, height)

  // Soft decorative glow circles
  const glows = [
    { x: 160, y: 260, r: 280, color: 'rgba(244, 114, 182, 0.25)' },
    { x: 920, y: 520, r: 300, color: 'rgba(192, 132, 252, 0.22)' },
    { x: 200, y: 1580, r: 320, color: 'rgba(244, 114, 182, 0.22)' },
    { x: 880, y: 1680, r: 260, color: 'rgba(251, 191, 36, 0.16)' },
  ]
  for (const g of glows) {
    const grad = ctx.createRadialGradient(g.x, g.y, 10, g.x, g.y, g.r)
    grad.addColorStop(0, g.color)
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2)
    ctx.fill()
  }

  // 2. Top pill badge
  ctx.save()
  drawRoundedRect(ctx, 210, 150, 660, 84, 42)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)'
  ctx.shadowColor = 'rgba(217, 59, 111, 0.16)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 8
  ctx.fill()
  ctx.lineWidth = 4
  ctx.strokeStyle = '#fbcfe8'
  ctx.stroke()
  ctx.restore()

  ctx.fillStyle = '#d93b6f'
  ctx.font = '700 34px "Fredoka", "Nunito", system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText('✨ Best Friend Dare Quiz 2027 ✨', width / 2, 193)

  // 3. Main frosted card
  const cardX = 86
  const cardY = 290
  const cardW = width - 172
  const cardH = 1280

  ctx.save()
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 64)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)'
  ctx.shadowColor = 'rgba(217, 59, 111, 0.22)'
  ctx.shadowBlur = 50
  ctx.shadowOffsetY = 18
  ctx.fill()
  ctx.lineWidth = 6
  ctx.strokeStyle = '#fbcfe8'
  ctx.stroke()
  ctx.restore()

  // Top gradient bar inside card
  ctx.save()
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 64)
  ctx.clip()
  const bar = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY)
  bar.addColorStop(0, '#f472b6')
  bar.addColorStop(0.5, '#fb7185')
  bar.addColorStop(1, '#c084fc')
  ctx.fillStyle = bar
  ctx.fillRect(cardX, cardY, cardW, 18)
  ctx.restore()

  // 4. Teddy avatar circle
  const avatarX = width / 2
  const avatarY = 510
  const avatarR = 136

  ctx.save()
  const ringGrad = ctx.createLinearGradient(avatarX - avatarR, avatarY - avatarR, avatarX + avatarR, avatarY + avatarR)
  ringGrad.addColorStop(0, '#f9a8d4')
  ringGrad.addColorStop(0.5, '#ffffff')
  ringGrad.addColorStop(1, '#e9d5ff')
  ctx.fillStyle = ringGrad
  ctx.shadowColor = 'rgba(244, 114, 182, 0.45)'
  ctx.shadowBlur = 36
  ctx.beginPath()
  ctx.arc(avatarX, avatarY, avatarR + 14, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()

  const teddy = await loadImage('/images/teddy.jpg')
  if (teddy) {
    ctx.save()
    ctx.beginPath()
    ctx.arc(avatarX, avatarY, avatarR, 0, Math.PI * 2)
    ctx.clip()
    ctx.drawImage(teddy, avatarX - avatarR, avatarY - avatarR, avatarR * 2, avatarR * 2)
    ctx.restore()
  }

  // 5. Player x Creator label
  ctx.fillStyle = '#7a4960'
  ctx.font = '800 38px "Nunito", system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(`${input.playerName.toUpperCase()}  ×  ${input.creatorName.toUpperCase()}`, width / 2, 725)

  // 6. Big Score
  const scoreGrad = ctx.createLinearGradient(340, 770, 740, 960)
  scoreGrad.addColorStop(0, '#e11d62')
  scoreGrad.addColorStop(0.55, '#d946ef')
  scoreGrad.addColorStop(1, '#8b5cf6')
  ctx.fillStyle = scoreGrad
  ctx.font = '700 190px "Fredoka", system-ui, sans-serif'
  ctx.fillText(`${input.score}/${input.total}`, width / 2, 875)

  // 7. Tier Title + Emoji
  ctx.fillStyle = '#3f1c2b'
  ctx.font = '700 58px "Fredoka", system-ui, sans-serif'
  ctx.fillText(`${input.tierTitle} ${input.tierEmoji}`, width / 2, 1025)

  // 8. Wrapped Tier Message
  ctx.fillStyle = '#6b3f54'
  ctx.font = '600 40px "Nunito", system-ui, sans-serif'
  const lines = wrapLines(ctx, input.tierMessage, cardW - 140).slice(0, 4)
  let msgY = 1130
  for (const line of lines) {
    ctx.fillText(line, width / 2, msgY)
    msgY += 58
  }

  // 9. Bottom inner CTA strip
  ctx.save()
  drawRoundedRect(ctx, cardX + 70, cardY + cardH - 160, cardW - 140, 102, 51)
  const ctaGrad = ctx.createLinearGradient(0, cardY + cardH - 160, 0, cardY + cardH - 58)
  ctaGrad.addColorStop(0, '#f4729f')
  ctaGrad.addColorStop(1, '#d93b6f')
  ctx.fillStyle = ctaGrad
  ctx.shadowColor = 'rgba(217, 59, 111, 0.35)'
  ctx.shadowBlur = 24
  ctx.shadowOffsetY = 8
  ctx.fill()
  ctx.restore()

  ctx.fillStyle = '#ffffff'
  ctx.font = '700 38px "Fredoka", system-ui, sans-serif'
  ctx.fillText('How well do YOU know me? 👀💖', width / 2, cardY + cardH - 108)

  // 10. Footer brand watermark
  ctx.fillStyle = '#7a4960'
  ctx.font = '800 34px "Nunito", system-ui, sans-serif'
  ctx.fillText(`Create yours free at  ${input.siteHost}`, width / 2, 1690)

  ctx.fillStyle = '#b47491'
  ctx.font = '700 28px "Nunito", system-ui, sans-serif'
  ctx.fillText('50 Fun & Flirty Questions · Live Bestie Leaderboard', width / 2, 1750)

  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'))
}

export async function downloadOrShareStoryCard(input: StoryCardInput): Promise<'shared' | 'downloaded' | 'failed'> {
  const blob = await generateStoryCardBlob(input)
  if (!blob) return 'failed'

  const safeName = input.playerName.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'bestie'
  const filename = `bestie-score-${safeName}.png`

  // On mobile devices that support file sharing, offer native share directly to Instagram Stories / WhatsApp Status
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && typeof File !== 'undefined') {
    const file = new File([blob], filename, { type: 'image/png' })
    const canShareFiles = typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })
    if (canShareFiles) {
      try {
        await navigator.share({
          title: 'My Best Friend Dare Score 💖',
          text: `I scored ${input.score}/${input.total} on ${input.creatorName}'s Best Friend Dare! 🧸✨`,
          files: [file],
        })
        return 'shared'
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return 'shared'
      }
    }
  }

  // Fallback: direct PNG download
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
  return 'downloaded'
}
