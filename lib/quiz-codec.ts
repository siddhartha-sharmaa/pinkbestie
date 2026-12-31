import { detectGender, localize, type Gender } from './gender'
import { QUESTION_POOL, localizePoolQuestion } from './questions'

export type QuizQuestion = {
  poolId: number | null
  text: string
  options: string[]
  answer: number
}

export type Quiz = {
  name: string
  questions: QuizQuestion[]
}

type EncodedQuestion = [number, number] | [string, string[], number]
type EncodedQuiz = { n: string; q: EncodedQuestion[] }

export const MAX_NAME = 24
export const MAX_QUESTION_TEXT = 120
export const MAX_OPTION_TEXT = 50

function toBase64Url(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(input: string): string {
  const base64 = input.replace(/-/g, '+').replace(/_/g, '/')
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function encodeQuiz(quiz: Quiz): string {
  const payload: EncodedQuiz = {
    n: quiz.name.trim().slice(0, MAX_NAME),
    q: quiz.questions.map((question) =>
      question.poolId !== null
        ? [question.poolId, question.answer]
        : [question.text, question.options, question.answer],
    ),
  }
  return toBase64Url(JSON.stringify(payload))
}

function isValidIndex(value: unknown, length: number): value is number {
  return Number.isInteger(value) && (value as number) >= 0 && (value as number) < length
}

export function decodeQuiz(data: string | undefined | null): Quiz | null {
  if (!data || data.length > 6000) return null
  try {
    const parsed = JSON.parse(fromBase64Url(data)) as unknown
    if (!parsed || typeof parsed !== 'object') return null
    const { n, q } = parsed as Partial<EncodedQuiz>
    if (typeof n !== 'string' || !n.trim() || !Array.isArray(q) || q.length < 1 || q.length > 15) {
      return null
    }

    const gender = detectGender(n)
    const questions: QuizQuestion[] = []
    for (const item of q) {
      if (!Array.isArray(item)) return null
      if (item.length === 2 && typeof item[0] === 'number') {
        const pool = QUESTION_POOL.find((question) => question.id === item[0])
        if (!pool || !isValidIndex(item[1], pool.options.length)) return null
        const localized = localizePoolQuestion(pool, gender)
        questions.push({ poolId: pool.id, text: localized.text, options: localized.options, answer: item[1] })
      } else if (item.length === 3 && typeof item[0] === 'string' && Array.isArray(item[1])) {
        const options = item[1]
          .filter((option): option is string => typeof option === 'string')
          .map((option) => option.slice(0, MAX_OPTION_TEXT))
        if (options.length < 2 || options.length > 4 || !isValidIndex(item[2], options.length)) return null
        questions.push({
          poolId: null,
          text: item[0].slice(0, MAX_QUESTION_TEXT),
          options,
          answer: item[2],
        })
      } else {
        return null
      }
    }

    return { name: n.trim().slice(0, MAX_NAME), questions }
  } catch {
    return null
  }
}

/** Stable short ID for a quiz: a 64-bit-ish FNV-1a hash of the encoded `?d=` payload. */
export function getQuizId(encoded: string): string {
  let h1 = 0x811c9dc5
  let h2 = 0x9747b28c
  for (let i = 0; i < encoded.length; i++) {
    const code = encoded.charCodeAt(i)
    h1 = Math.imul(h1 ^ code, 0x01000193)
    h2 = Math.imul(h2 ^ code, 0x85ebca6b)
    h2 ^= h2 >>> 13
  }
  const part = (value: number) => (value >>> 0).toString(36).padStart(7, '0')
  return `${part(h1)}${part(h2)}`
}

export type ResultTier = { title: string; emoji: string; message: string }

/** `gender` is the quiz creator's, so messages talk about them correctly. */
export function getResultTier(score: number, total: number, gender: Gender = 'neutral'): ResultTier {
  const ratio = total === 0 ? 0 : score / total
  const tier = (title: string, emoji: string, message: string): ResultTier => ({
    title,
    emoji,
    message: localize(message, gender),
  })
  if (ratio >= 1)
    return tier(
      'Certified Soulmate!',
      '👑💖',
      '10/10?! Are you secretly reading their mind?! You literally know every single detail — absolute main-character bestie energy! 🥹✨',
    )
  if (ratio >= 0.8)
    return tier(
      'Absolute VIP Bestie!',
      '💖🔥',
      'Whoa, you totally crushed it! Just a tiny step from 10/10 — you officially own a permanent VIP spot in their heart! 🥰✨',
    )
  if (ratio >= 0.6)
    return tier(
      'Sweet Connection!',
      '💕✨',
      'Pretty impressive! You definitely pay attention to the good stuff — one more late-night chat and you will ace 10/10 easy! 😉',
    )
  if (ratio >= 0.4)
    return tier(
      'Half Bestie, Half Mystery!',
      '😜🧸',
      'Haha, solid 50/50 vibes! You know the chaos, now grab coffee together so they can spill the rest of the secrets! ☕😂',
    )
  if (ratio >= 0.2)
    return tier(
      'Cute Guesswork!',
      '😂🙈',
      'Okay, your guessing game is hilarious — 10/10 for confidence though! Clearly you two need more hangouts ASAP! 🍕😜',
    )
  return tier(
    'Plot Twist: Mystery Stranger!',
    '🤣💖',
    'LMAO did you close your eyes and tap?! Still adorable though — consider this your official invite to get to know them way better! 💌✨',
  )
}

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL
  if (explicit) return explicit.replace(/\/$/, '')
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL
  if (production) return `https://${production}`
  return 'http://localhost:3000'
}
