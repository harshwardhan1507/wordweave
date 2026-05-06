import type { GeneratedWord } from '../App'

type WordCardProps = {
  word: GeneratedWord
  index: number
  selected?: boolean
  onClick?: () => void
}

export function WordCard({ word, index, selected = false, onClick }: WordCardProps) {
  const label = word.source === 'modern' ? 'Modern' : 'Story'

  return (
    <article
      onClick={onClick}
      className={`word-card group relative min-h-44 cursor-pointer overflow-hidden rounded-[1.5rem] border p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_24px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:shadow-[0_0_34px_rgba(34,211,238,0.18),0_0_58px_rgba(168,85,247,0.16)] ${
        selected
          ? 'border-green-400/50 bg-green-500/[0.15] hover:border-green-400/60 hover:bg-green-500/[0.2]'
          : 'border-white/10 bg-white/[0.07] hover:border-cyan-200/40 hover:bg-white/[0.1]'
      }`}
      style={{ animationDelay: `${index * 85}ms` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br opacity-70 transition duration-300 group-hover:opacity-100 ${
        selected 
          ? 'from-green-400/12 via-transparent to-green-500/10' 
          : 'from-white/12 via-transparent to-fuchsia-400/10'
      }`} />
      <div className={`absolute -right-12 -top-12 h-24 w-24 rounded-full blur-2xl transition duration-300 ${
        selected ? 'bg-green-300/25 group-hover:bg-green-300/30' : 'bg-cyan-300/20 group-hover:bg-fuchsia-300/25'
      }`} />

      <div className="relative flex h-full flex-col justify-between gap-8">
        <span className={`w-fit rounded-full border px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.2em] ${
          selected 
            ? 'border-green-400/30 bg-green-500/20 text-green-100/90' 
            : 'border-white/10 bg-black/20 text-cyan-100/75'
        }`}>
          {label}
        </span>
        <h2 className={`break-all text-3xl font-black leading-none ${
          selected ? 'text-green-100' : 'text-white'
        }`}>
          {word.text}
        </h2>
      </div>
    </article>
  )
}
