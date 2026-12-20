"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

/**
 * Upgraded horizontal slider with smooth scroll progress indicator,
 * edge fade masks, modern glass chevron buttons, and disabled boundary states.
 */
export function HorizontalSlider({
  children,
  ariaLabel,
}: {
  children: React.ReactNode
  ariaLabel: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)

  const sync = () => {
    const el = containerRef.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < max - 4)
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1)
  }

  useEffect(() => {
    sync()
    const el = containerRef.current
    if (!el) return
    el.addEventListener("scroll", sync, { passive: true })
    const ro = new ResizeObserver(sync)
    ro.observe(el)
    return () => {
      el.removeEventListener("scroll", sync)
      ro.disconnect()
    }
  }, [])

  const scrollByAmount = (dir: "left" | "right") => {
    const el = containerRef.current
    if (!el) return
    const amount = el.clientWidth * 0.85 * (dir === "left" ? -1 : 1)
    el.scrollBy({ left: amount, behavior: "smooth" })
  }

  return (
    <div className="relative group/slider">
      {/* Subtle left/right edge fade masks */}
      {canLeft && (
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute left-0 top-0 bottom-14 w-12 z-20 bg-gradient-to-r from-slate-950 to-transparent"
        />
      )}
      {canRight && (
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute right-0 top-0 bottom-14 w-12 z-20 bg-gradient-to-l from-slate-950 to-transparent"
        />
      )}

      <div
        ref={containerRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault()
            scrollByAmount("left")
          } else if (e.key === "ArrowRight") {
            e.preventDefault()
            scrollByAmount("right")
          }
        }}
        className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scrollbar-hide rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
      >
        {children}
      </div>

      {/* Modern controls + live scroll progress bar */}
      <div className="mt-4 flex items-center gap-4">
        <div className="flex-1 h-[2px] rounded-full bg-emerald-500/15 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 transition-all duration-150"
            style={{ width: `${Math.max(12, Math.round(progress * 100))}%` }}
          />
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canLeft}
            aria-label="Scroll left"
            className="p-2 rounded-full border border-emerald-500/30 bg-slate-950/80 text-emerald-300 hover:border-cyan-400 hover:text-cyan-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canRight}
            aria-label="Scroll right"
            className="p-2 rounded-full border border-emerald-500/30 bg-slate-950/80 text-emerald-300 hover:border-cyan-400 hover:text-cyan-200 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
