"use client"

import { useEffect, useState } from "react"
import { CipherText } from "./CipherText"
import { experienceData } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function ExperienceSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [spineProgress, setSpineProgress] = useState(0)

  useEffect(() => {
    let rafId: number | null = null
    const compute = () => {
      rafId = null
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.78
      const total = Math.max(1, rect.height - vh * 0.25)
      const p = Math.min(1, Math.max(0, (start - rect.top) / total))
      setSpineProgress(p)
    }

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(compute)
    }
    compute()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [ref])

  const pct = Math.round(spineProgress * 100)
  const activeCount = Math.max(1, Math.ceil(spineProgress * experienceData.length))

  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="experience-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="experience" />
            </h2>
            <div className="inline-flex items-center gap-2 text-[10px] text-gray-400">
              <span className="text-cyan-400/90">
                TRACE {String(pct).padStart(3, "0")}%
              </span>
              <span className="text-gray-600">·</span>
              <span>
                {Math.min(experienceData.length, activeCount)}/{experienceData.length} nodes
              </span>
            </div>
          </div>

          {/* Scroll-linked vertical spine + telemetry pulse */}
          <div className="relative pl-6 sm:pl-8 space-y-4">
            <div
              aria-hidden="true"
              className="absolute left-[7px] sm:left-[9px] top-3 bottom-3 w-[2px] rounded-full bg-emerald-500/15"
            >
              <div
                className="relative w-full rounded-full bg-gradient-to-b from-cyan-400 via-emerald-400 to-emerald-500 transition-[height] duration-100"
                style={{ height: `${pct}%` }}
              >
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]" />
              </div>
            </div>

            {experienceData.map((e, i) => {
              const isPrimary = i === 0
              const threshold = i / Math.max(1, experienceData.length - 1)
              const lit = spineProgress >= threshold - 0.15
              return (
                <div
                  key={i}
                  className={`relative scroll-reveal delay-${Math.min(i + 1, 4)} rounded-lg px-4 py-3.5 transition-colors border-l-2 ${
                    isPrimary
                      ? "border-cyan-400 bg-cyan-950/15"
                      : "border-emerald-500/25 hover:border-emerald-400/60 bg-black/25"
                  }`}
                >
                  {/* Milestone dot pinned to the scroll spine */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[28px] top-5 w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                      lit
                        ? isPrimary
                          ? "bg-cyan-400 border-cyan-200 shadow-[0_0_10px_#22d3ee]"
                          : "bg-emerald-400 border-emerald-200 shadow-[0_0_8px_#34d399]"
                        : "bg-slate-950 border-emerald-500/35"
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div>
                      <span className={`font-bold text-sm ${isPrimary ? "text-cyan-300" : "text-emerald-300"}`}>
                        {e.role}
                      </span>
                      <span className="text-gray-500 mx-2">·</span>
                      <span className="text-xs sm:text-sm text-gray-300">{e.org}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[9px] px-1.5 py-0.5 rounded border border-emerald-500/25 bg-black/50 text-emerald-400/90">
                        {e.status}
                      </span>
                      <span className="text-[11px] text-gray-500">{e.when}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed mt-1.5 max-w-2xl">
                    {e.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
