import { useState } from 'react'
import { BackgroundGlows } from './components/BackgroundGlows'
import { Stopwatch } from './components/Stopwatch'
import { WordCard } from './components/WordCard'
import { modernWords, normalWords } from './data/words'

type WordSource = 'story' | 'modern'

export type GeneratedWord = {
  text: string
  source: WordSource
}

const WORD_COUNT = 5
const NORMAL_WORD_COUNT = 3
const MODERN_WORD_COUNT = 2

const shuffle = <T,>(items: readonly T[]): T[] => {
  const shuffled = [...items]

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ]
  }

  return shuffled
}

const pickUniqueWords = (
  words: readonly string[],
  count: number,
  source: WordSource,
): GeneratedWord[] =>
  shuffle(words)
    .slice(0, count)
    .map((word) => ({
      text: word,
      source,
    }))

const generateWords = (): GeneratedWord[] => {
  const selectedWords = [
    ...pickUniqueWords(normalWords, NORMAL_WORD_COUNT, 'story'),
    ...pickUniqueWords(modernWords, MODERN_WORD_COUNT, 'modern'),
  ]

  return shuffle(selectedWords).slice(0, WORD_COUNT)
}

function App() {
  const [words, setWords] = useState<GeneratedWord[]>([])
  const [selectedWords, setSelectedWords] = useState<Set<number>>(new Set())

  const toggleWordSelection = (index: number) => {
    setSelectedWords((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(index)) {
        newSet.delete(index)
      } else {
        newSet.add(index)
      }
      return newSet
    })
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#060713] px-3 py-12 text-white sm:px-4">
      <BackgroundGlows />
      <Stopwatch />

      <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyan-100/80 shadow-[0_0_40px_rgba(34,211,238,0.12)] backdrop-blur-xl">
          <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.95)]" />
          Story Spark Engine
        </div>

        <h1 className="max-w-4xl bg-gradient-to-br from-white via-cyan-100 to-fuchsia-200 bg-clip-text text-6xl font-black leading-[0.95] text-transparent sm:text-7xl lg:text-8xl">
          WordWeave
        </h1>

        <p className="mt-6 max-w-2xl text-base font-medium leading-8 text-slate-300 sm:text-lg">
          Five fresh prompts for tiny stories, strange worlds, and sharp ideas.
          Click once, weave anything.
        </p>

        <button
          type="button"
          onClick={() => {
            setWords(generateWords())
            setSelectedWords(new Set())
          }}
          className="group mt-10 rounded-full border border-cyan-200/30 bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-violet-500 px-8 py-4 text-sm font-black uppercase tracking-[0.22em] text-slate-950 shadow-[0_0_36px_rgba(168,85,247,0.38),0_0_60px_rgba(34,211,238,0.2)] transition duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_0_44px_rgba(34,211,238,0.42),0_0_90px_rgba(217,70,239,0.28)] focus:outline-none focus:ring-2 focus:ring-cyan-200 focus:ring-offset-4 focus:ring-offset-[#060713]"
        >
          <span className="transition duration-300 group-hover:tracking-[0.28em]">
            Generate Words
          </span>
        </button>

        <div
          aria-live="polite"
          className="mt-12 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {words.map((word, index) => (
            <WordCard
              key={`${word.text}-${index}`}
              word={word}
              index={index}
              selected={selectedWords.has(index)}
              onClick={() => toggleWordSelection(index)}
            />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
