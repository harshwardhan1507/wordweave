import type { GeneratedWord } from '../App'

type WordCardProps = {
  word: GeneratedWord
  index: number
  selected?: boolean
  onClick?: () => void
}

export function WordCard({ word, index, selected = false, onClick }: WordCardProps) {
  return (
    <article
      onClick={onClick}
      className={`word-card group relative min-h-52 cursor-pointer overflow-hidden rounded-[1.75rem] border p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_0_34px_rgba(34,211,238,0.22),0_0_58px_rgba(168,85,247,0.2)] ${
        selected
          ? 'border-emerald-400/60 bg-emerald-500/[0.18] hover:border-emerald-400/70 hover:bg-emerald-500/[0.25]'
          : 'border-white/10 bg-white/[0.07] hover:border-cyan-200/40 hover:bg-white/[0.12]'
      }`}
      style={{ animationDelay: `${index * 85}ms` }}
    >
      <div
        className={`absolute inset-0 bg-gradient-to-br opacity-70 transition duration-300 group-hover:opacity-100 ${
          selected
            ? 'from-emerald-400/15 via-transparent to-emerald-500/12'
            : 'from-white/12 via-transparent to-fuchsia-400/10'
        }`}
      />
      <div
        className={`absolute -right-12 -top-12 h-28 w-28 rounded-full blur-2xl transition duration-300 ${
          selected ? 'bg-emerald-300/30 group-hover:bg-emerald-300/35' : 'bg-cyan-300/20 group-hover:bg-fuchsia-300/25'
        }`}
      />

      <div className="relative flex h-full flex-col justify-between gap-8">
        <div className="flex items-center justify-between">
          <span
            className={`w-fit rounded-full border px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.2em] ${
              selected
                ? 'border-emerald-400/40 bg-emerald-500/25 text-emerald-100'
                : 'border-cyan-300/20 bg-cyan-950/40 text-cyan-200'
            }`}
          >
            Word {index + 1}
          </span>
        </div>
        <h2
          className={`break-words text-3xl font-black tracking-tight sm:text-4xl ${
            selected ? 'text-emerald-100 drop-shadow-[0_0_12px_rgba(52,211,153,0.4)]' : 'text-white'
          }`}
        >
          {word.text}
        </h2>
      </div>
    </article>
  )
}
