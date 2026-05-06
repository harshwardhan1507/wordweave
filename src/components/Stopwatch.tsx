import { useState, useEffect, useCallback } from 'react'

// Inline SVG icons
const PlayIcon = () => (
  <svg className="h-4 w-4 fill-cyan-200 text-cyan-200" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
)

const PauseIcon = () => (
  <svg className="h-4 w-4 fill-cyan-200 text-cyan-200" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
)

const ResetIcon = () => (
  <svg className="relative h-4 w-4 text-violet-200 transition-transform group-hover:rotate-[-90deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12" />
    <path d="M3 3v9h9" />
  </svg>
)

const DEFAULT_TIME = 120 // 2 minutes in seconds

export function Stopwatch() {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIME)
  const [isRunning, setIsRunning] = useState(false)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const toggleTimer = useCallback(() => {
    setIsRunning((prev) => !prev)
  }, [])

  const resetTimer = useCallback(() => {
    setIsRunning(false)
    setTimeLeft(DEFAULT_TIME)
  }, [])

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isRunning, timeLeft])

  const isFinished = timeLeft === 0
  const progress = timeLeft / DEFAULT_TIME

  const getStatusColor = () => {
    if (isFinished) return 'stroke-red-500'
    if (isRunning) return 'stroke-cyan-400'
    return 'stroke-violet-400'
  }

  const getGlowColor = () => {
    if (isFinished) return 'shadow-red-500/30'
    if (isRunning) return 'shadow-cyan-400/30'
    return 'shadow-violet-400/20'
  }

  return (
    <div
      className={`fixed right-6 top-1/3 z-20 -translate-y-1/2 rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-5 shadow-[0_24px_70px_rgba(0,0,0,0.4)] backdrop-blur-2xl transition-all duration-300 ${getGlowColor()} hover:shadow-[0_0_50px_rgba(34,211,238,0.15)]`}
    >
      <div className="flex flex-col items-center gap-4">
        {/* Header */}
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          <span className="text-[0.65rem] font-black uppercase tracking-[0.25em] text-cyan-100/80">
            Focus
          </span>
        </div>

        {/* Circular Timer */}
        <div className="relative">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full blur-xl">
            <div
              className={`h-full w-full rounded-full transition-all duration-500 ${
                isRunning ? 'bg-cyan-400/20' : 'bg-transparent'
              }`}
            />
          </div>

          {/* SVG Progress Ring */}
          <svg className="relative h-24 w-24 -rotate-90 transform">
            {/* Background circle */}
            <circle
              cx="48"
              cy="48"
              r="42"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="4"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="48"
              cy="48"
              r="42"
              className={`${getStatusColor()} transition-all duration-1000 ease-linear`}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 42}`}
              strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress)}`}
              style={{
                filter: isRunning ? 'drop-shadow(0 0 6px rgba(34,211,238,0.5))' : 'none',
              }}
            />
          </svg>

          {/* Time Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`font-mono text-2xl font-black transition-colors duration-300 ${
                isFinished
                  ? 'text-red-400 drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]'
                  : isRunning
                    ? 'text-white drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]'
                    : 'text-white/90'
              }`}
            >
              {formatTime(timeLeft)}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTimer}
            className={`group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border transition-all duration-300 ${
              isRunning
                ? 'border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.2)] hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                : 'border-white/15 bg-white/5 hover:border-cyan-400/30 hover:bg-cyan-500/10'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-violet-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
            {isRunning ? <PauseIcon /> : <PlayIcon />}
          </button>

          <button
            onClick={resetTimer}
            className="group relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/5 transition-all duration-300 hover:border-violet-400/30 hover:bg-violet-500/10 hover:shadow-[0_0_15px_rgba(168,85,247,0.2)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-400/20 to-fuchsia-500/20 opacity-0 transition-opacity group-hover:opacity-100" />
            <ResetIcon />
          </button>
        </div>
      </div>
    </div>
  )
}
