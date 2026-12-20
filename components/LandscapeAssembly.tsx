"use client"

import { useEffect, useRef } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const LANDSCAPE_SRC = "/landscape-watchtower.jpg"
const LANDSCAPE_CAPTION =
  "Ordering the chaos — scattered signal resolving into a lone beacon watching the horizon."

type Particle = {
  homeX: number
  homeY: number
  scatterX: number
  scatterY: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  stagger: number
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3)
}

/**
 * Full-bleed, borderless scroll-driven pixel-dispersion landscape.
 * Merges seamlessly into the site background via feathered edge masks,
 * stays dispersed until scrolled into view, pulls together as you scroll
 * down, disperses upward when scrolling back up, and reacts to mouse sweeps.
 */
export function LandscapeAssembly() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let destroyed = false
    let rafId: number | null = null
    let particles: Particle[] = []
    let w = window.innerWidth
    let h = Math.round(Math.min(720, Math.max(360, (w * 9) / 16)))
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -9999, y: -9999, active: false }
    let smoothProgress = 0
    let targetProgress = 0

    // Stays completely dispersed until the canvas enters the lower viewport,
    // reaching 100% smoothly as you scroll through it toward the bottom.
    const computeTargetProgress = () => {
      const rect = stage.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const start = vh * 0.88
      const end = vh * 0.22
      const raw = (start - rect.top) / Math.max(1, start - end)
      targetProgress = Math.min(1, Math.max(0, raw))
    }

    const sample = (img: HTMLImageElement) => {
      const rect = stage.getBoundingClientRect()
      w = Math.max(320, Math.floor(rect.width || window.innerWidth))
      h = Math.max(260, Math.floor(rect.height || (w * 9) / 16))

      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement("canvas")
      off.width = w
      off.height = h
      const o = off.getContext("2d")
      if (!o) return

      // Cover crop to fill full viewport width seamlessly
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight)
      const canvasAspect = w / h
      let dw = w
      let dh = h
      let ox = 0
      let oy = 0
      if (imgAspect > canvasAspect) {
        dw = h * imgAspect
        ox = -(dw - w) / 2
      } else {
        dh = w / imgAspect
        oy = -(dh - h) / 2
      }
      o.drawImage(img, ox, oy, dw, dh)

      const data = o.getImageData(0, 0, w, h).data
      // Balanced density for crisp full-bleed detail at smooth 60fps
      const step = w >= 1200 ? 7 : w >= 768 ? 6 : 5
      const pxSize = Math.max(3.2, step - 0.5)
      const next: Particle[] = []

      for (let y = 0; y < h; y += step) {
        // Vertical edge fade baked into particle alpha so top/bottom dissolve organically
        const topFade = Math.min(1, y / (h * 0.2))
        const botFade = Math.min(1, (h - y) / (h * 0.22))
        const vFade = topFade * botFade

        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4
          const a = data[i + 3]
          if (a < 60) continue
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          if (r + g + b < 20) continue

          const sideFade = Math.min(1, Math.min(x, w - x) / (w * 0.08))
          const edgeAlpha = vFade * sideFade
          if (edgeAlpha < 0.04) continue

          // Disperse upward & slightly outward so scrolling up pulls the art apart cleanly
          const angle = Math.random() * Math.PI * 2
          const spread = 60 + Math.random() * 220
          const sx = x + Math.cos(angle) * spread
          const sy = y - 130 - Math.random() * 320

          next.push({
            homeX: x,
            homeY: y,
            scatterX: sx,
            scatterY: sy,
            x: sx,
            y: sy,
            vx: 0,
            vy: 0,
            color: `rgba(${r},${g},${b},${edgeAlpha.toFixed(2)})`,
            size: pxSize,
            // Slight bottom-up + random organic wave stagger
            stagger: Math.min(1, (y / h) * 0.45 + Math.random() * 0.55),
          })
        }
      }

      particles = next
      computeTargetProgress()
      smoothProgress = targetProgress
      wake()
    }

    const draw = () => {
      rafId = null
      if (destroyed) return

      computeTargetProgress()
      smoothProgress += (targetProgress - smoothProgress) * 0.09
      const eased = easeOutCubic(Math.min(1, Math.max(0, smoothProgress)))

      // Completely transparent canvas — blends directly over Aurora + RadarDotGrid!
      ctx.clearRect(0, 0, w, h)

      const repelRadius = 82
      const repelSq = repelRadius * repelRadius
      let moving = false

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const localT = Math.min(1, Math.max(0, eased * 1.32 - p.stagger * 0.32))
        const goalX = p.scatterX + (p.homeX - p.scatterX) * localT
        const goalY = p.scatterY + (p.homeY - p.scatterY) * localT

        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dSq = dx * dx + dy * dy
          if (dSq < repelSq && dSq > 0.01) {
            const d = Math.sqrt(dSq)
            const f = (1 - d / repelRadius) * 9.2
            p.vx += (dx / d) * f + (Math.random() - 0.5) * 1.8
            p.vy += (dy / d) * f + (Math.random() - 0.5) * 1.8
          }
        }

        p.vx += (goalX - p.x) * 0.145
        p.vy += (goalY - p.y) * 0.145
        p.vx *= 0.8
        p.vy *= 0.8
        p.x += p.vx
        p.y += p.vy

        if (Math.abs(p.x - goalX) > 0.3 || Math.abs(p.y - goalY) > 0.3) {
          moving = true
        }

        ctx.globalAlpha = 0.14 + localT * 0.86
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }
      ctx.globalAlpha = 1

      if (moving || pointer.active || Math.abs(targetProgress - smoothProgress) > 0.004) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const wake = () => {
      if (rafId === null && !destroyed && particles.length > 0) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const img = new window.Image()
    img.src = LANDSCAPE_SRC
    img.onload = () => {
      if (!destroyed) sample(img)
    }

    const onScroll = () => wake()
    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) sample(img)
    }
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active = true
      wake()
    }
    const onLeave = () => {
      pointer.active = false
      pointer.x = -9999
      pointer.y = -9999
      wake()
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerenter", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerenter", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
    }
  }, [prefersReducedMotion])

  return (
    <section
      ref={sectionRef}
      id="watchtower"
      aria-label="Closing watchtower pixel-art landscape"
      className="relative w-full pt-8 pb-2 bg-transparent"
    >
      {/* Full-bleed edge-to-edge borderless canvas melting straight into site background */}
      <div
        ref={stageRef}
        className="relative w-screen left-1/2 -translate-x-1/2 h-[54vw] min-h-[300px] max-h-[680px] overflow-visible"
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)",
        }}
      >
        {prefersReducedMotion ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={LANDSCAPE_SRC}
            alt={LANDSCAPE_CAPTION}
            className="w-full h-full object-cover"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
            }}
          />
        ) : (
          <canvas
            ref={canvasRef}
            role="img"
            aria-label={LANDSCAPE_CAPTION}
            className="w-full h-full block cursor-crosshair"
          />
        )}
      </div>

      {/* Quiet centered story line + minimal monochrome signature */}
      <div className="relative z-10 text-center font-mono px-4 mt-2 space-y-1.5">
        <p className="text-[11px] sm:text-xs text-gray-400/80">
          {LANDSCAPE_CAPTION}
        </p>
        <p className="wd-rgb-hover inline-block text-[10px] tracking-[0.22em] text-cyan-400/55 hover:text-cyan-300 transition-colors cursor-default">
          {"// 0xPB · BREAK · DEFEND · SHIP"}
        </p>
      </div>
    </section>
  )
}
