export type Gender = 'male' | 'female' | 'neutral'

const FEMALE_NAMES = new Set([
  'priya', 'neha', 'pooja', 'puja', 'riya', 'anjali', 'simran', 'kajal', 'shreya', 'divya', 'kavita', 'sonam',
  'palak', 'khushi', 'muskan', 'mehak', 'noor', 'mannat', 'jannat', 'nancy', 'tanu', 'ritu', 'sneha', 'ananya',
  'aisha', 'diya', 'isha', 'nisha', 'komal', 'payal', 'swati', 'shivani', 'tanvi', 'sakshi', 'pari', 'ruhi',
])

const MALE_NAMES = new Set([
  'rahul', 'rohit', 'aman', 'kartik', 'karthik', 'siddharth', 'aryan', 'ankit', 'shubham', 'abhishek', 'vikas',
  'deepak', 'saurabh', 'mohit', 'sumit', 'harsh', 'yash', 'aditya', 'manish', 'sachin', 'akash', 'aakash',
  'gaurav', 'ravi', 'raj', 'dev', 'krishna', 'arjun', 'rohan', 'karan', 'varun', 'vishal', 'nikhil', 'sahil',
  'hari', 'rishi', 'surya', 'rudra', 'arya', 'atharva', 'ashish', 'ayush', 'piyush', 'tushar', 'naveen', 'vivek',
])

const NEUTRAL_NAMES = new Set(['kiran', 'sam', 'alex', 'amrit', 'jasmeet', 'harpreet', 'gurpreet', 'simar'])

const FEMALE_SUFFIXES = [
  'priya', 'neha', 'pooja', 'puja', 'riya', 'anjali', 'simran', 'kajal', 'shreya', 'divya', 'kavita', 'sonam',
  'palak', 'khushi', 'muskan', 'ika', 'ita', 'ini', 'ee', 'ia', 'ya', 'a', 'i',
]

const MALE_SUFFIXES = [
  'raj', 'deep', 'veer', 'jit', 'dev', 'kumar', 'nath', 'kant', 'endra', 'ndra', 'inder', 'arth', 'ansh',
  'esh', 'ish', 'ash', 'eer', 'ay', 'ey', 'an', 'un', 'ul', 'it', 'av', 'ak', 'ar', 'ir', 'ik', 'ad', 'id',
  'il', 'in', 'ath', 'har', 'rya', 'shna', 'rva',
]

function normalizeFirstName(name: string): string {
  const first = name.trim().split(/\s+/)[0] ?? ''
  return first.toLowerCase().replace(/[^a-z]/g, '')
}

export function detectGender(name: string): Gender {
  const first = normalizeFirstName(name)
  if (!first) return 'neutral'
  if (NEUTRAL_NAMES.has(first)) return 'neutral'
  if (FEMALE_NAMES.has(first)) return 'female'
  if (MALE_NAMES.has(first)) return 'male'
  if (MALE_SUFFIXES.some((suffix) => first.length > suffix.length && first.endsWith(suffix))) return 'male'
  if (/(itya|urya)$/.test(first)) return 'male'
  if (FEMALE_SUFFIXES.some((suffix) => first.length > suffix.length && first.endsWith(suffix))) return 'female'
  return 'neutral'
}

/**
 * Picks the right Hinglish word using `{male|female}` or `{male|female|neutral}` markers.
 * Without a third option, neutral shows both forms, e.g. `{karta|karti}` becomes "karta/karti".
 */
export function localize(text: string, gender: Gender): string {
  return text.replace(
    /\{([^{}|]+)\|([^{}|]+)(?:\|([^{}|]+))?\}/g,
    (_match, male: string, female: string, neutral?: string) => {
      if (gender === 'male') return male
      if (gender === 'female') return female
      if (neutral) return neutral
      return male === female ? male : `${male}/${female}`
    },
  )
}
