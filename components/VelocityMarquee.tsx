"use client"

import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const ITEMS = [
  "LLM FIREWALLS",
  "MCP RUNTIME SECURITY",
  "AST + LLM SCANNING",
  "OFFENSIVE RESEARCH",
  "DRDO (SAG)",
  "ZERO-TRUST AGENTS",
]

/**
 * Kinetic scroll-velocity marquee strip.
 * Baseline gentle horizontal glide whose speed and slight italic skew respond
 * dynamically to how fast the user scrolls up or down.
 */
export function VelocityMarquee() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (prefersReducedMotion) return
    const track = trackRef.current
    if (!track) return

    let offset = 0
    let lastScrollY = window.scrollY
    let velocity = 0
    let dir = -1
    let rafId: number | null = null
    let destroyed = false

    const tick = () => {
      if (destroyed) return
      const nowY = window.scrollY
      const delta = nowY - lastScrollY
      lastScrollY = nowY

      if (Math.abs(delta) > 0.2) {
        dir = delta > 0 ? -1 : 1
        velocity = Math.min(24, Math.max(-24, velocity * 0.65 + delta * 0.45))
      } else {
        velocity *= 0.92
      }

      const speed = dir * 0.55 - velocity * 0.22
      offset += speed
      const halfWidth = track.scrollWidth / 2
      if (halfWidth > 0) {
        if (offset <= -halfWidth) offset += halfWidth
        if (offset >= 0) offset -= halfWidth
      }

      const skew = Math.max(-8, Math.min(8, velocity * -0.28))
      track.style.transform = `translate3d(${offset.toFixed(1)}px, 0, 0) skewX(${skew.toFixed(2)}deg)`
      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)
    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [prefersReducedMotion])

  const row = (
    <div className="flex items-center gap-8 pr-8 shrink-0">
      {ITEMS.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-8 font-mono text-xs sm:text-sm font-bold tracking-[0.22em] text-emerald-400/35 whitespace-nowrap"
        >
          <span>{item}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/40" aria-hidden="true" />
        </span>
      ))}
    </div>
  )

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-emerald-500/15 bg-black/30 py-3.5 select-none"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {row}
        {row}
      </div>
    </div>
  )
}
