import { NextResponse } from 'next/server'
import { decodeQuiz } from '@/lib/quiz-codec'
import { saveQuiz } from '@/lib/quiz-store'

const MAX_BODY_BYTES = 8192
const NO_STORE = { 'Cache-Control': 'no-store' }

export async function POST(request: Request) {
  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: 'Payload too large' }, { status: 413, headers: NO_STORE })
  }

  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400, headers: NO_STORE })
  }

  const encoded = typeof (body as { data?: unknown })?.data === 'string' ? (body as { data: string }).data : null
  if (!encoded || !decodeQuiz(encoded)) {
    return NextResponse.json({ error: 'Invalid quiz payload' }, { status: 400, headers: NO_STORE })
  }

  const result = await saveQuiz(encoded)
  return NextResponse.json(result, { headers: NO_STORE })
}
