'use client'

import { useState, type FormEvent } from 'react'
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react'
import { detectGender, type Gender } from '@/lib/gender'
import { QUIZ_LENGTH, getQuestionsFor, localizePoolQuestion, pickQuizQuestions, type QuizMode } from '@/lib/questions'
import { MAX_NAME, MAX_OPTION_TEXT, MAX_QUESTION_TEXT, type Quiz, type QuizQuestion } from '@/lib/quiz-codec'
import { cn } from '@/lib/utils'
import { ProgressBar } from './progress-bar'

type Slot = QuizQuestion

const buildSlots = (gender: Gender, mode: QuizMode): Slot[] =>
  pickQuizQuestions(gender, mode).map((question) => ({
    poolId: question.id,
    text: question.text,
    options: question.options,
    answer: -1,
  }))

const filledCount = (slot: Slot) => slot.options.filter((option) => option.trim()).length

function isSlotReady(slot: Slot): boolean {
  if (slot.answer < 0) return false
  if (slot.poolId !== null) return true
  return slot.text.trim().length > 0 && filledCount(slot) >= 2 && slot.options[slot.answer]?.trim().length > 0
}

function canSaveEdit(slot: Slot): boolean {
  return slot.text.trim().length > 0 && filledCount(slot) >= 2
}

function cleanSlot(slot: Slot): Slot {
  const correct = slot.options[slot.answer]?.trim()
  const options = slot.options.map((option) => option.trim()).filter(Boolean)
  return { poolId: null, text: slot.text.trim(), options, answer: correct ? options.indexOf(correct) : -1 }
}

function finalizeSlot(slot: Slot): QuizQuestion {
  return slot.poolId !== null ? slot : cleanSlot(slot)
}

export function Creator({
  onComplete,
  invalidLink,
  mode = 'default',
}: {
  onComplete: (quiz: Quiz) => void
  invalidLink: boolean
  mode?: QuizMode
}) {
  const [name, setName] = useState('')
  const [step, setStep] = useState<number | null>(null)
  const [slots, setSlots] = useState<Slot[]>([])
  const [slotsGender, setSlotsGender] = useState<Gender | null>(null)
  const [editing, setEditing] = useState(false)
  const [backup, setBackup] = useState<Slot | null>(null)

  const updateSlot = (index: number, next: Partial<Slot>) =>
    setSlots((current) => current.map((slot, i) => (i === index ? { ...slot, ...next } : slot)))

  const gender = slotsGender ?? 'neutral'

  const unusedPool = () => {
    const used = new Set(slots.map((slot) => slot.poolId))
    return getQuestionsFor(gender).filter((question) => !used.has(question.id))
  }

  const swapQuestion = (index: number) => {
    const available = unusedPool()
    if (available.length === 0) return
    const pick = localizePoolQuestion(available[Math.floor(Math.random() * available.length)], gender)
    updateSlot(index, { poolId: pick.id, text: pick.text, options: pick.options, answer: -1 })
  }

  const startEdit = (index: number, blank: boolean) => {
    setBackup(slots[index])
    updateSlot(index, blank ? { poolId: null, text: '', options: ['', '', '', ''], answer: -1 } : { poolId: null })
    setEditing(true)
  }

  const saveEdit = (index: number) => {
    updateSlot(index, cleanSlot(slots[index]))
    setEditing(false)
    setBackup(null)
  }

  const cancelEdit = (index: number) => {
    if (backup) updateSlot(index, backup)
    setEditing(false)
    setBackup(null)
  }

  const goTo = (next: number | null) => {
    if (editing && step !== null) cancelEdit(step)
    setStep(next)
  }

  const handleNameSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!name.trim()) return
    const detected = detectGender(name)
    if (detected !== slotsGender || slots.length === 0) {
      setSlots(buildSlots(detected, mode))
      setSlotsGender(detected)
    }
    setStep(0)
  }

  if (step === null || slots.length === 0) {
    return (
      <form onSubmit={handleNameSubmit} className="flex flex-col gap-4 animate-pop">
        {invalidLink && (
          <p role="alert" className="rounded-2xl bg-secondary p-3 text-center text-sm font-semibold text-foreground">
            Oops! This quiz link looks broken. Let&apos;s create your own fresh quiz 🧸
          </p>
        )}
        <label htmlFor="creator-name" className="font-heading text-xl font-semibold">
          What&apos;s your name?
        </label>
        <input
          id="creator-name"
          value={name}
          onChange={(event) => setName(event.target.value.slice(0, MAX_NAME))}
          placeholder="e.g. Sophia"
          autoComplete="given-name"
          maxLength={MAX_NAME}
          className="input-cute h-14 rounded-full px-5 text-lg outline-none"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="btn-glossy flex min-h-14 items-center justify-center gap-2 rounded-full px-4 py-3 text-lg"
        >
          <Sparkles className="size-5" aria-hidden="true" />
          Start Creating Quiz
        </button>
      </form>
    )
  }

  const slot = slots[step]
  const isLast = step === QUIZ_LENGTH - 1
  const canSwap = unusedPool().length > 0
  const secondaryButton =
    'flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border-2 border-pink-200 bg-white px-4 py-2 text-sm font-bold transition hover:border-primary disabled:opacity-50'

  return (
    <div className="flex flex-col gap-5">
      <ProgressBar current={step + 1} total={QUIZ_LENGTH} label={`Question ${step + 1} of ${QUIZ_LENGTH}`} />

      <div key={`${step}-${slot.poolId ?? 'custom'}-${editing}`} className="flex flex-col gap-4 animate-pop">
        {editing ? (
          <QuestionEditor slot={slot} onChange={(next) => updateSlot(step, next)} />
        ) : (
          <fieldset className="flex flex-col gap-3">
            <legend className="mb-1 text-pretty font-heading text-xl font-semibold leading-snug">{slot.text}</legend>
            <p className="text-sm text-muted-foreground">Pick your honest answer (or swap from 50 questions) 👇</p>
            {slot.options.map((option, optionIndex) => {
              const selected = slot.answer === optionIndex
              return (
                <button
                  key={`${optionIndex}-${option}`}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateSlot(step, { answer: optionIndex })}
                  className={cn(
                    'flex min-h-14 items-center justify-between gap-3 rounded-3xl border-2 px-4 py-3 text-left text-base font-semibold transition active:scale-[0.98]',
                    selected
                      ? 'border-primary bg-pink-100 text-foreground shadow-md'
                      : 'border-pink-200 bg-pink-50/60 hover:-translate-y-0.5 hover:border-primary hover:shadow-md',
                  )}
                >
                  <span className="min-w-0 break-words">{option}</span>
                  {selected && <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              )
            })}
          </fieldset>
        )}
      </div>

      {editing ? (
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => saveEdit(step)}
            disabled={!canSaveEdit(slot)}
            className="btn-glossy flex min-h-11 flex-[2] items-center justify-center gap-2 rounded-full px-4 py-2 text-base"
          >
            Save Changes ✅
          </button>
          <button type="button" onClick={() => cancelEdit(step)} className={secondaryButton}>
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => swapQuestion(step)} disabled={!canSwap} className={secondaryButton}>
            Swap Question 🔄
          </button>
          <button type="button" onClick={() => startEdit(step, false)} className={secondaryButton}>
            Edit Question ✏️
          </button>
          <button type="button" onClick={() => startEdit(step, true)} className={secondaryButton}>
            + Write Custom Question
          </button>
        </div>
      )}

      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => goTo(step === 0 ? null : step - 1)}
          aria-label="Previous question"
          className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-pink-200 bg-white transition hover:border-primary"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled={editing || !isSlotReady(slot)}
          onClick={() => {
            if (isLast) onComplete({ name: name.trim(), questions: slots.map(finalizeSlot) })
            else goTo(step + 1)
          }}
          className="btn-glossy flex min-h-14 flex-1 items-center justify-center gap-2 rounded-full px-3 py-3 text-lg"
        >
          {isLast ? 'Finish My Quiz 🎉' : 'Next Question'}
          {!isLast && <ArrowRight className="size-5" aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}

function QuestionEditor({ slot, onChange }: { slot: Slot; onChange: (next: Partial<Slot>) => void }) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="custom-question" className="font-heading text-xl font-semibold">
        Edit Question ✏️
      </label>
      <input
        id="custom-question"
        value={slot.text}
        maxLength={MAX_QUESTION_TEXT}
        onChange={(event) => onChange({ text: event.target.value })}
        placeholder="e.g. Who is my secret crush? 🙈"
        className="input-cute h-14 rounded-full px-5 text-base outline-none"
      />
      <p className="text-sm text-muted-foreground">Customize the options and check the right answer (at least 2)</p>
      {slot.options.map((option, optionIndex) => {
        const selected = slot.answer === optionIndex
        return (
          <div key={optionIndex} className="flex items-center gap-2">
            <button
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`Mark option ${optionIndex + 1} as the correct answer`}
              onClick={() => onChange({ answer: optionIndex })}
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-full border-2 transition',
                selected ? 'border-primary bg-primary text-primary-foreground' : 'border-pink-200 bg-white',
              )}
            >
              {selected && <Check className="size-5" aria-hidden="true" />}
            </button>
            <input
              value={option}
              maxLength={MAX_OPTION_TEXT}
              aria-label={`Option ${optionIndex + 1}`}
              onChange={(event) =>
                onChange({ options: slot.options.map((o, i) => (i === optionIndex ? event.target.value : o)) })
              }
              placeholder={`Option ${optionIndex + 1}`}
              className="input-cute h-12 min-w-0 flex-1 rounded-full px-4 outline-none"
            />
          </div>
        )
      })}
    </div>
  )
}
