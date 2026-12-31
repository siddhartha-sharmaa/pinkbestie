import { localize, type Gender } from './gender'

export type Audience = 'all' | 'girl' | 'boy'

export type PoolQuestion = {
  id: number
  audience: Audience
  text: string
  options: string[]
}

/**
 * 50 friendly & playfully flirty English questions.
 * All questions use `audience: 'all'` so every creator can browse and swap across all 50.
 */
export const QUESTION_POOL: PoolQuestion[] = [
  // Friendly & Fun Bestie Vibes (0-24)
  { id: 0, audience: 'all', text: 'What is my all-time favorite comfort food?', options: ['Pizza 🍕', 'Ramen / Noodles 🍜', 'Ice Cream 🍦', 'Tacos / Burgers 🍔'] },
  { id: 1, audience: 'all', text: 'Where will you usually find me at 2 AM?', options: ['Scrolling Reels 📱', 'Raiding the fridge 🍫', 'Deep late-night talks 📞', 'Fast asleep 😴'] },
  { id: 2, audience: 'all', text: 'What do I do when I am secretly mad at someone?', options: ['Go totally silent 🤐', 'Eat snacks to calm down 🍟', 'Vent to my bestie 😤', 'Get emotional 🥺'] },
  { id: 3, audience: 'all', text: 'Where is my ultimate dream getaway?', options: ['Paris 🗼', 'Bali 🌴', 'Swiss Alps 🏔️', 'Tokyo 🌸'] },
  { id: 4, audience: 'all', text: 'What kind of Reels do I send you the most?', options: ['Chaotic memes 😂', 'Cute couple / crush reels 💖', 'Food cravings 🍜', 'Travel & aesthetic vibes ✈️'] },
  { id: 5, audience: 'all', text: 'My idea of the perfect weekend plan?', options: ['Cozy Netflix & snacks 🍿', 'Party all night 🎉', 'Long midnight drive 🚗', 'Sleeping all day 🛌'] },
  { id: 6, audience: 'all', text: 'What is my go-to drink order?', options: ['Iced Coffee 🧋', 'Hot Chai / Tea ☕', 'Boba / Matcha 🍵', 'Sparkling Lemonade 🍋'] },
  { id: 7, audience: 'all', text: 'Which spirit animal matches my energy?', options: ['Sleepy Panda 🐼', 'Moody Cat 🐱', 'Loyal Golden Retriever 🐶', 'Midnight Owl 🦉'] },
  { id: 8, audience: 'all', text: 'Which app steals most of my screen time?', options: ['Instagram 📸', 'WhatsApp / Texts 💬', 'YouTube ▶️', 'Spotify 🎧'] },
  { id: 9, audience: 'all', text: 'What is my instant mood booster?', options: ['Favorite playlist 🎶', 'Sweet treats 🍰', 'A surprise text 💌', 'Retail therapy 🛍️'] },
  { id: 10, audience: 'all', text: 'What is our best hangout activity together?', options: ['Spilling the tea 🗣️', 'Food hopping 🍟', 'Taking cute pics & Reels 🤳', '3 AM voice calls 🌙'] },
  { id: 11, audience: 'all', text: 'What is my favorite movie genre?', options: ['Rom-Com 💕', 'Horror 👻', 'Action / Thriller 💥', 'Comedy 🤣'] },
  { id: 12, audience: 'all', text: 'What is my biggest secret weakness?', options: ['Good food 🍕', 'Late-night naps 😴', 'Cute compliments 🥰', 'Online shopping 🛍️'] },
  { id: 13, audience: 'all', text: 'What is my weirdest daily habit?', options: ['Overthinking everything 🌀', 'Laughing at nothing 🤣', 'Replaying one song 50 times 🎧', 'Leaving texts on read by mistake 🙈'] },
  { id: 14, audience: 'all', text: 'What would I love most for my birthday?', options: ['Midnight surprise 🎂', 'Handwritten note & gift 🎁', 'Candlelight dinner 🍽️', 'Crazy party with friends 🎉'] },
  { id: 15, audience: 'all', text: 'If I won the lottery tomorrow, what is my first move?', options: ['Book a world tour 🌍', 'Buy my dream house 🏠', 'Spoil my favorite people 🥹', 'Throw an iconic party 🥳'] },
  { id: 16, audience: 'all', text: 'What makes me laugh the hardest?', options: ['Inside jokes 😂', 'Embarrassing stories 🤭', 'Sarcastic roasts 😜', 'Random silly reels 🤣'] },
  { id: 17, audience: 'all', text: 'Which season is totally my vibe?', options: ['Rainy & cozy 🌧️', 'Winter hoodies 🧣', 'Sunny beach summer ☀️', 'Blooming spring 🌸'] },
  { id: 18, audience: 'all', text: 'What is my hidden talent?', options: ['Giving great advice 💡', 'Singing in the shower 🎤', 'Dancing like nobody is watching 💃', 'Cooking midnight snacks 🍳'] },
  { id: 19, audience: 'all', text: 'What is the one thing I cannot live without?', options: ['My phone 📱', 'Coffee / Tea ☕', 'Music 🎧', 'My favorite person 💖'] },
  { id: 20, audience: 'all', text: 'What is my biggest pet peeve?', options: ['Dry one-word replies 📵', 'Canceling plans last minute ❌', 'Lying 🤥', 'Showing off 🙄'] },
  { id: 21, audience: 'all', text: 'How fast do I usually reply to texts?', options: ['In 0.5 seconds ⚡', 'Depends who it is 👀', '3 business days later 🐢', 'Reply in my head & forget 🙈'] },
  { id: 22, audience: 'all', text: 'What is my role in the friend group?', options: ['The therapist 🫶', 'The chaotic comedian 🤪', 'The planner 📅', 'The hopeless romantic 💘'] },
  { id: 23, audience: 'all', text: 'What fills up most of my camera roll?', options: ['Selfies & fits 🤳', 'Food pics 🍕', 'Sunset & aesthetic shots 🌅', 'Screenshots & memes 😂'] },
  { id: 24, audience: 'all', text: 'If we went on a road trip, what is my job?', options: ['DJ on aux 🎶', 'Passenger princess / king 👑', 'Snack distributor 🍫', 'Driver with the playlist 🚗'] },

  // Playful, Sweet & Flirty Vibes (25-49)
  { id: 25, audience: 'all', text: 'What is my #1 green flag in someone?', options: ['Remembers tiny details 🥹', 'Makes me laugh nonstop 😂', 'Always texts back fast 💬', 'Protective & caring vibe 🛡️'] },
  { id: 26, audience: 'all', text: 'How do I act when I am around my crush?', options: ['Suddenly shy & quiet 🙈', 'Playfully teasing them 😏', 'Acting way too cool 😎', 'Smiling like an idiot 🥰'] },
  { id: 27, audience: 'all', text: 'What is my ultimate dream date?', options: ['Stargazing & long drive ✨', 'Cozy cafe & rain ☕', 'Sunset beach walk 🌅', 'Cooking & movies at home 🍿'] },
  { id: 28, audience: 'all', text: 'What is my main love language?', options: ['Quality time 🕰️', 'Sweet words & compliments 💌', 'Warm hugs & holding hands 🤗', 'Thoughtful little gifts 🎁'] },
  { id: 29, audience: 'all', text: 'What makes me blush instantly?', options: ['Unexpected eye contact 👀', 'A genuine compliment 💖', 'Hearing my name softly 🫣', 'Playful flirting 😏'] },
  { id: 30, audience: 'all', text: 'What is the first thing I notice about someone?', options: ['Their smile 😊', 'Their eyes ✨', 'Their vibe & humor 😂', 'Their style & scent 🧥'] },
  { id: 31, audience: 'all', text: 'How do I drop hints when I like someone?', options: ['Sending flirty reels 😉', 'Teasing them constantly 😜', 'Liking their stories fast ❤️', 'I never hint — I keep it secret 🤫'] },
  { id: 32, audience: 'all', text: 'What kind of text from you makes my whole day?', options: ['"Just thought of you" 💭', '"Get ready, I am picking you up" 🚗', 'A cute random selfie 📸', 'A voice note before sleep 🌙'] },
  { id: 33, audience: 'all', text: 'What is my biggest red flag in dating?', options: ['Mixed signals 🚩', 'Ghosting & dry texting 👻', 'Zero effort 😒', 'Too much ego 🙄'] },
  { id: 34, audience: 'all', text: 'What is my flirting style?', options: ['Sarcastic & teasing 😏', 'Sweet & cheesy 🍯', 'Subtle eye contact 👀', 'Total awkward panic 😅'] },
  { id: 35, audience: 'all', text: 'Would I ever make the first move?', options: ['Yes, confidence 100% 🔥', 'Only after 100 green lights 🚦', 'Over text, maybe 📱', 'No way, you go first 🙈'] },
  { id: 36, audience: 'all', text: 'What song vibe describes my romantic side?', options: ['Slow late-night R&B 🌙', 'Dreamy Bollywood / acoustic 🎸', 'Upbeat pop crush energy 💖', 'Main-character cinema soundtrack 🎬'] },
  { id: 37, audience: 'all', text: 'If we were stuck in the rain together, what would I do?', options: ['Dance in the rain 💃', 'Run for hot coffee ☕', 'Share one umbrella closely ☂️', 'Record a cute aesthetic video 📱'] },
  { id: 38, audience: 'all', text: 'What cute gesture melts my heart every time?', options: ['Walking on the traffic side 🚶', 'Sharing their jacket 🧥', 'Checking if I got home safe 🏠', 'Saving me the last bite 🍰'] },
  { id: 39, audience: 'all', text: 'How long does it take me to catch feelings?', options: ['One great conversation 💬', 'After weeks of friendship 🫶', 'Instant spark at first sight ⚡', 'Takes forever, I guard my heart 🔒'] },
  { id: 40, audience: 'all', text: 'What is my favorite kind of late-night conversation?', options: ['Flirty banter & teasing 😉', 'Deep life & future talks 🌌', 'Confessing secret crushes 🤫', 'Silly jokes until we pass out 😂'] },
  { id: 41, audience: 'all', text: 'What nickname would I secretly love being called?', options: ['Something cute & cheesy 🍯', 'A funny inside-joke name 😜', 'Just my real name softly 💫', 'My favorite person\'s custom pet name 💖'] },
  { id: 42, audience: 'all', text: 'What is my vibe on a first date?', options: ['Super talkative & bubbly ✨', 'Nervous & giggly 🤭', 'Smooth & charming 😎', 'Quiet at first, wild later 🔥'] },
  { id: 43, audience: 'all', text: 'If I steal something from you, what is it going to be?', options: ['Your oversized hoodie 🧥', 'Your fries 🍟', 'Your sunglasses 😎', 'Your heart obviously 💘'] },
  { id: 44, audience: 'all', text: 'What gives me instant butterflies?', options: ['A surprise forehead kiss / hug 🦋', 'Long unbroken eye contact 👀', 'A late-night "miss you" text 💌', 'Someone defending me 🛡️'] },
  { id: 45, audience: 'all', text: 'What is my honest opinion on "friends to lovers"?', options: ['Literally the best trope 💖', 'Cute if the vibe is right ✨', 'Risky but exciting 👀', 'Besties stay besties 🫶'] },
  { id: 46, audience: 'all', text: 'Which romantic movie moment do I secretly want?', options: ['Rainy-day confession 🌧️', 'Airport / train station hug ✈️', 'Slow dancing in the kitchen 🎶', 'Falling asleep on a road trip 🚗'] },
  { id: 47, audience: 'all', text: 'What kind of compliment works on me best?', options: ['About my smile or eyes ✨', 'About my vibe / personality 🫶', 'About my outfit or scent 👗', 'Telling me I am your favorite 💖'] },
  { id: 48, audience: 'all', text: 'If you left me on seen for 5 hours, what am I doing?', options: ['Pretending I did not notice 😎', 'Double-texting with a meme 😂', 'Overthinking everything 🌀', 'Waiting 5 hours to reply back 😏'] },
  { id: 49, audience: 'all', text: 'Be honest — what kind of duo are we?', options: ['Certified soulmates 💖', 'Lowkey flirty besties 😉', 'Partners in crime 🔥', 'Chaotic comedy duo 😂'] },
]

export const QUIZ_LENGTH = 10

export type LocalizedQuestion = { id: number; text: string; options: string[] }

export function localizePoolQuestion(question: PoolQuestion, gender: Gender): LocalizedQuestion {
  return {
    id: question.id,
    text: localize(question.text, gender),
    options: question.options.map((option) => localize(option, gender)),
  }
}

/** Returns all available pool questions for the creator. */
export function getQuestionsFor(gender: Gender): PoolQuestion[] {
  return QUESTION_POOL.filter(
    (question) =>
      question.audience === 'all' ||
      (gender === 'male' && question.audience === 'boy') ||
      (gender === 'female' && question.audience === 'girl'),
  )
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export type QuizMode = 'default' | 'crush' | 'couple'

export function pickQuizQuestions(gender: Gender, mode: QuizMode = 'default'): LocalizedQuestion[] {
  const relevant = getQuestionsFor(gender)
  let preferred = relevant
  if (mode === 'crush') {
    preferred = relevant.filter((q) => q.id >= 25)
  } else if (mode === 'couple') {
    const coupleIds = new Set([0, 3, 5, 11, 14, 19, 25, 27, 28, 29, 30, 32, 33, 36, 37, 38, 40, 41, 43, 44, 46, 47, 49])
    preferred = relevant.filter((q) => coupleIds.has(q.id))
  }
  const pool = preferred.length >= QUIZ_LENGTH ? preferred : relevant
  return shuffle(pool)
    .slice(0, QUIZ_LENGTH)
    .map((question) => localizePoolQuestion(question, gender))
}
