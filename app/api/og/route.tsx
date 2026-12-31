import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'nodejs'

const MAX_NAME = 24
let cachedTeddyUri: string | null = null

async function getTeddyDataUri(): Promise<string | null> {
  if (cachedTeddyUri) return cachedTeddyUri
  try {
    const filePath = path.join(process.cwd(), 'public', 'images', 'teddy-og.png')
    const buffer = await readFile(filePath)
    cachedTeddyUri = `data:image/png;base64,${buffer.toString('base64')}`
    return cachedTeddyUri
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const raw = request.nextUrl.searchParams.get('n')
  const cleaned = raw ? raw.replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, MAX_NAME) : ''
  const isPersonalized = cleaned.length > 0
  const teddyUri = await getTeddyDataUri()

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #FFF0F6 0%, #FCE7F3 45%, #EFE2FF 100%)',
          padding: 44,
          position: 'relative',
        }}
      >
        {/* Decorative pastel glows */}
        <div
          style={{
            position: 'absolute',
            top: -80,
            left: -80,
            width: 340,
            height: 340,
            borderRadius: 999,
            background: 'rgba(244, 114, 182, 0.28)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -90,
            right: -60,
            width: 360,
            height: 360,
            borderRadius: 999,
            background: 'rgba(192, 132, 252, 0.28)',
          }}
        />

        {/* Main crisp frosted card */}
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'rgba(255, 255, 255, 0.94)',
            borderRadius: 42,
            border: '4px solid #fbcfe8',
            boxShadow: '0 24px 60px rgba(217, 59, 111, 0.18)',
            padding: '44px 56px',
            color: '#3f1c2b',
          }}
        >
          {/* Left column: Teddy mascot */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 44,
            }}
          >
            <div
              style={{
                width: 276,
                height: 276,
                borderRadius: 999,
                background: 'linear-gradient(135deg, #f9a8d4 0%, #ffffff 50%, #e9d5ff 100%)',
                padding: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 18px 44px rgba(244, 114, 182, 0.42)',
              }}
            >
              {teddyUri ? (
                <img
                  src={teddyUri}
                  alt="Cute teddy bear"
                  width={252}
                  height={252}
                  style={{
                    width: 252,
                    height: 252,
                    borderRadius: 999,
                    objectFit: 'cover',
                    border: '6px solid #ffffff',
                  }}
                />
              ) : (
                <div
                  style={{
                    width: 252,
                    height: 252,
                    borderRadius: 999,
                    background: '#fff5f8',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 120,
                  }}
                >
                  🧸
                </div>
              )}
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 18,
                padding: '8px 22px',
                borderRadius: 999,
                background: '#fdf2f8',
                border: '2px solid #fbcfe8',
                color: '#d93b6f',
                fontSize: 22,
                fontWeight: 700,
              }}
            >
              100% Free · No Login
            </div>
          </div>

          {/* Right column: Copy + CTA */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              justifyContent: 'center',
              flex: 1,
            }}
          >
            <div
              style={{
                display: 'flex',
                padding: '10px 26px',
                borderRadius: 999,
                background: '#fff0f6',
                border: '2px solid #f9a8d4',
                color: '#d93b6f',
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              Best Friend Dare Quiz 2027
            </div>

            <div
              style={{
                display: 'flex',
                marginTop: 24,
                fontSize: isPersonalized ? (cleaned.length > 13 ? 58 : 72) : 64,
                fontWeight: 800,
                lineHeight: 1.08,
                color: '#3f1c2b',
              }}
            >
              {isPersonalized ? `${cleaned} dared you!` : 'How Well Do You Know Me?'}
            </div>

            <div
              style={{
                display: 'flex',
                marginTop: 20,
                fontSize: 30,
                color: '#7a4960',
                lineHeight: 1.35,
              }}
            >
              {isPersonalized
                ? '10 fun & flirty questions · See your rank on the Live Leaderboard!'
                : 'Pick from 50 fun & flirty questions, share your link, and find your Soulmate Bestie!'}
            </div>

            <div
              style={{
                display: 'flex',
                marginTop: 34,
                padding: '18px 46px',
                borderRadius: 999,
                background: 'linear-gradient(180deg, #f4729f 0%, #d93b6f 100%)',
                color: '#ffffff',
                fontSize: 34,
                fontWeight: 800,
                boxShadow: '0 8px 0 #9f1c49, 0 16px 30px rgba(217, 59, 111, 0.35)',
              }}
            >
              {isPersonalized ? 'Accept the Dare' : 'Create Your Quiz'}
            </div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
