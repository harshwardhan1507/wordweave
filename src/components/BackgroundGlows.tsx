export function BackgroundGlows() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute left-1/2 top-0 h-[26rem] w-[42rem] -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[110px]" />
      <div className="absolute -left-28 top-1/4 h-[24rem] w-[24rem] rounded-full bg-fuchsia-500/25 blur-[100px]" />
      <div className="absolute -right-32 bottom-4 h-[26rem] w-[26rem] rounded-full bg-violet-600/30 blur-[115px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_76%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(6,7,19,0.24)_45%,rgba(6,7,19,0.92)_100%)]" />
    </div>
  )
}
