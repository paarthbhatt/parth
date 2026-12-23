"use client"

import { useMotionControl } from "../hooks/usePrefersReducedMotion"

export function Header({
  introDone,
  show3D = false,
  onToggle3D,
  onOpenPalette,
}: {
  introDone: boolean
  show3D?: boolean
  onToggle3D?: () => void
  onOpenPalette?: () => void
}) {
  const { systemReduced, effectiveReduced, toggle } = useMotionControl()

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-40 border-b-2 border-emerald-500/30 bg-black/90 backdrop-blur-md shadow-[0_8px_32px_-8px_rgba(16,185,129,0.4)] transition-all duration-700 overflow-hidden",
        introDone ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4",
      ].join(" ")}
    >
      <div className="absolute inset-0 scanlines opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] motion-safe:animate-pulse" />
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_#06b6d4] motion-safe:animate-pulse" />
            <span className="h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6] motion-safe:animate-pulse" />
            <div className="wd-rgb-hover ml-1 sm:ml-2 md:ml-3 w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-white text-xs sm:text-sm font-bold flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.5)] border border-emerald-500 cursor-default">
              PB
            </div>
          </div>

          <div className="hidden sm:block absolute left-1/2 -translate-x-1/2">
            <span className="text-sm sm:text-base md:text-lg lg:text-xl font-bold font-mono text-emerald-400 tracking-tight">
              Parth Bhatt
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggle}
              aria-pressed={!effectiveReduced}
              title={
                effectiveReduced
                  ? systemReduced
                    ? "Visual effects paused by OS reduced-motion setting. Click to enable."
                    : "Visual effects paused. Click to enable."
                  : "Visual effects enabled. Click to pause."
              }
              className={`px-2 py-1 rounded font-mono text-[10px] sm:text-xs border transition-colors ${
                effectiveReduced && systemReduced
                  ? "border-amber-400/70 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25"
                  : effectiveReduced
                  ? "border-slate-600 bg-black/60 text-slate-400 hover:text-emerald-300 hover:border-emerald-400/60"
                  : "border-emerald-500/35 bg-emerald-500/5 text-emerald-300/90 hover:bg-emerald-500/15 hover:border-emerald-400"
              }`}
            >
              {effectiveReduced ? (systemReduced ? "[ENABLE_FX]" : "[FX:OFF]") : "[FX:ON]"}
            </button>
            {onToggle3D && (
              <button
                type="button"
                onClick={onToggle3D}
                aria-pressed={show3D}
                className={`px-2 py-1 rounded font-mono text-[10px] sm:text-xs border transition-colors ${
                  show3D
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                    : "border-emerald-500/40 bg-emerald-500/5 text-emerald-300 hover:bg-emerald-500/15 hover:border-emerald-400"
                }`}
              >
                {show3D ? "[EXIT_3D]" : "[3D_MODE]"}
              </button>
            )}
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open command palette"
                className="px-2 py-1 rounded font-mono text-[10px] sm:text-xs border border-emerald-500/35 bg-black/60 text-gray-300 hover:text-emerald-300 hover:border-emerald-400 transition-colors"
              >
                Ctrl+K
              </button>
            )}
          </div>
        </div>
        <div className="h-0.5 w-full bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 opacity-70" />
      </div>
    </header>
  )
}
