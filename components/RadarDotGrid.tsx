"use client"

import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

type Pulse = { x: number; y: number; r: number; alpha: number }

/**
 * Ultra-subtle threat-radar dot grid canvas fixed behind the page.
 * Dots softly brighten and drift near the cursor; clicking emits a faint
 * sonar ring. Disabled automatically for reduced-motion or coarse pointers.
 */
export function RadarDotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    if (typeof window === "undefined") return
    if (window.matchMedia("(any-hover: none)").matches) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = window.innerWidth
    let h = window.innerHeight
    const spacing = 36
    const mouse = { x: -9999, y: -9999 }
    const pulses: Pulse[] = []
    let rafId: number | null = null
    let destroyed = false

    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const draw = () => {
      rafId = null
      if (destroyed) return
      ctx.clearRect(0, 0, w, h)

      const maxDist = 175
      const maxDistSq = maxDist * maxDist

      for (let y = spacing / 2; y < h; y += spacing) {
        for (let x = spacing / 2; x < w; x += spacing) {
          const dx = x - mouse.x
          const dy = y - mouse.y
          const dSq = dx * dx + dy * dy

          let alpha = 0.14
          let px = x
          let py = y
          let rad = 1.4
          let cyanMix = 0

          if (dSq < maxDistSq) {
            const d = Math.sqrt(dSq)
            const t = 1 - d / maxDist
            alpha = 0.14 + t * 0.56
            rad = 1.4 + t * 1.9
            cyanMix = t
            if (d > 0.5) {
              px = x + (dx / d) * t * 7
              py = y + (dy / d) * t * 7
            }
          }

          // Brighten briefly when a click pulse wave crosses this dot.
          for (let i = 0; i < pulses.length; i++) {
            const p = pulses[i]
            const pd = Math.hypot(x - p.x, y - p.y)
            const band = Math.abs(pd - p.r)
            if (band < 34) {
              const boost = (1 - band / 34) * p.alpha
              alpha = Math.min(0.92, alpha + boost * 0.8)
              rad = Math.max(rad, 1.4 + boost * 2.2)
              cyanMix = Math.min(1, cyanMix + boost)
            }
          }

          const rCol = Math.round(16 + cyanMix * 18)
          const gCol = Math.round(185 + cyanMix * 26)
          const bCol = Math.round(129 + cyanMix * 109)
          ctx.fillStyle = `rgba(${rCol},${gCol},${bCol},${alpha.toFixed(3)})`
          ctx.fillRect(px - rad / 2, py - rad / 2, rad, rad)
        }
      }

      // Advance active radar rings
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i]
        p.r += 7.5
        p.alpha *= 0.96
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(34,211,238,${(p.alpha * 0.42).toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        if (p.alpha < 0.02 || p.r > Math.max(w, h)) {
          pulses.splice(i, 1)
        }
      }

      if (pulses.length > 0) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const wake = () => {
      if (rafId === null && !destroyed) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      wake()
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
      wake()
    }
    const onClick = (e: MouseEvent) => {
      pulses.push({ x: e.clientX, y: e.clientY, r: 6, alpha: 1 })
      if (pulses.length > 3) pulses.shift()
      wake()
    }

    window.addEventListener("resize", resize)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerleave", onLeave)
    window.addEventListener("click", onClick)
    draw()

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("click", onClick)
    }
  }, [prefersReducedMotion])

  if (prefersReducedMotion) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none opacity-80"
    />
  )
}
