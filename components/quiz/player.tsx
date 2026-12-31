'use client'

import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, X } from 'lucide-react'
import { submitScore } from '@/lib/leaderboard-client'
import { MAX_NAME, type Quiz } from '@/lib/quiz-codec'
import { cn } from '@/lib/utils'
import { Confetti } from './confetti'
import { ProgressBar } from './progress-bar'
import { ResultCard } from './result-card'

const CORRECT_REACTIONS = ['Spot on! 💖', 'You know me so well! ✨', 'Nailed it! 🧸', 'Heart officially won! 💕']
const WRONG_REACTIONS = ['Nope! 😂', 'Oops, not quite! 🙈', 'Nice try! 😜', 'Wait, really? 🤭']
const OPTION_TINTS = ['bg-pink-50', 'bg-purple-50', 'bg-rose-50', 'bg-fuchsia-50']

export function Player({
  quiz,
  quizId,
  onFinished,
}: {
  quiz: Quiz
  quizId: string
  onFinished?: (playerName: string) => void
}) {
  const [playerName, setPlayerName] = useState('')
  const [started, setStarted] = useState(false)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [burst, setBurst] = useState(0)
  const [finished, setFinished] = useState(false)

  const total = quiz.questions.length

  const handleStart = (event: FormEvent) => {
    event.preventDefault()
    if (playerName.trim()) setStarted(true)
  }

  if (!started) {
    return (
      <form onSubmit={handleStart} className="flex flex-col gap-4 animate-pop">
        <div className="text-center">
          <h1 className="text-balance font-heading text-3xl font-semibold leading-tight">
            {quiz.name}&apos;s Best Friend Dare 🧸💖
          </h1>
          <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
            {quiz.name} dared you to take this quiz! {total} questions — let&apos;s see how well you really know them 👀
          </p>
        </div>
        <label htmlFor="player-name" className="font-heading text-xl font-semibold">
          What&apos;s your name?
        </label>
        <input
          id="player-name"
          value={playerName}
          onChange={(event) => setPlayerName(event.target.value.slice(0, MAX_NAME))}
          placeholder="e.g. Alex"
          autoComplete="given-name"
          maxLength={MAX_NAME}
          className="input-cute h-14 rounded-full px-5 text-lg outline-none"
        />
        <button
          type="submit"
          disabled={!playerName.trim()}
          className="btn-glossy flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-lg"
        >
          Accept the Dare 💖
        </button>
      </form>
    )
  }

  if (finished) {
    return <ResultCard creatorName={quiz.name} playerName={playerName.trim()} score={score} total={total} />
  }

  const question = quiz.questions[index]
  const answered = picked !== null
  const wasCorrect = picked === question.answer
  const reactions = wasCorrect ? CORRECT_REACTIONS : WRONG_REACTIONS
  const reaction = reactions[index % reactions.length]

  const pick = (optionIndex: number) => {
    if (answered) return
    setPicked(optionIndex)
    if (optionIndex === question.answer) {
      setScore((value) => value + 1)
      setBurst((value) => value + 1)
    }
  }

  const next = () => {
    if (index === total - 1) {
      const trimmedName = playerName.trim()
      void submitScore({ quizId, friendName: trimmedName, score, total })
      onFinished?.(trimmedName)
      setFinished(true)
      return
    }
    setIndex(index + 1)
    setPicked(null)
  }

  return (
    <div className="flex flex-col gap-5">
      <Confetti burst={burst} count={16} variant="hearts" />
      <ProgressBar current={index + 1} total={total} label={`Question ${index + 1}/${total} · Score ${score}`} />

      <fieldset key={index} className="flex flex-col gap-3 animate-pop">
        <legend className="mb-3 text-pretty font-heading text-xl font-semibold leading-snug">
          <span className="block text-sm font-bold text-primary">{quiz.name}&apos;s Question</span>
          {question.text}
        </legend>
        {question.options.map((option, optionIndex) => {
          const isAnswer = optionIndex === question.answer
          const isPicked = optionIndex === picked
          return (
            <button
              key={`${optionIndex}-${option}`}
              type="button"
              disabled={answered}
              onClick={() => pick(optionIndex)}
              className={cn(
                'flex min-h-14 items-center gap-3 rounded-3xl border-2 py-2 pl-2 pr-4 text-left text-base font-semibold transition disabled:cursor-default',
                !answered &&
                  `border-pink-200 hover:-translate-y-0.5 hover:border-primary hover:shadow-md active:scale-[0.98] ${OPTION_TINTS[optionIndex % OPTION_TINTS.length]}`,
                answered &&
                  isAnswer &&
                  'animate-mint-glow border-emerald-400 bg-gradient-to-r from-emerald-200 to-emerald-300 text-emerald-950 shadow-[0_0_22px_2px_rgba(52,211,153,0.45)]',
                answered && isPicked && !isAnswer && 'animate-shake border-rose-400 bg-rose-200 text-rose-950',
                answered && !isAnswer && !isPicked && 'border-pink-100 bg-white opacity-60',
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-full bg-white font-heading text-sm font-semibold text-primary shadow-sm',
                  answered && isAnswer && 'text-emerald-700',
                  answered && isPicked && !isAnswer && 'text-rose-700',
                )}
              >
                {String.fromCharCode(65 + optionIndex)}
              </span>
              <span className="min-w-0 flex-1 break-words">{option}</span>
              {answered && isAnswer && <Check className="size-5 shrink-0" aria-label="Correct answer" />}
              {answered && isPicked && !isAnswer && <X className="size-5 shrink-0" aria-label="Wrong answer" />}
            </button>
          )
        })}
      </fieldset>

      <div aria-live="polite" className="min-h-8 text-center">
        {answered && <p className="animate-pop font-heading text-2xl font-semibold">{reaction}</p>}
      </div>

      <button
        type="button"
        onClick={next}
        disabled={!answered}
        className="btn-glossy flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-lg"
      >
        {index === total - 1 ? 'See My Result 🎁' : 'Next Question'}
        {index !== total - 1 && <ArrowRight className="size-5" aria-hidden="true" />}
      </button>
    </div>
  )
}
