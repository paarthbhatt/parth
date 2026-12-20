"use client"

import { useEffect, useRef, useState } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

type Particle = {
  homeX: number
  homeY: number
  x: number
  y: number
  vx: number
  vy: number
  color: string
  size: number
  delayUntil: number
}

/**
 * Interactive pixel-dispersion wordmark canvas.
 * Rasterizes `text` into a crisp emerald -> cyan -> blue dot-matrix whose
 * particles scatter when the cursor slices across them and reform smoothly.
 */
export function ParticleWordmark({
  text,
  className = "",
}: {
  text: string
  className?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let destroyed = false
    let inView = true
    let rafId: number | null = null
    let particles: Particle[] = []
    let w = 640
    let h = 110
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -9999, y: -9999, active: false }
    const repelRadius = 56

    const buildParticles = () => {
      const rect = wrap.getBoundingClientRect()
      w = Math.max(260, Math.min(920, Math.floor(rect.width || 640)))
      const charCount = Math.max(1, text.length)
      const fontSize = Math.max(28, Math.min(76, Math.floor((w * 0.92) / (charCount * 0.66))))
      h = Math.max(72, Math.round(fontSize * 1.65))

      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement("canvas")
      off.width = w
      off.height = h
      const offCtx = off.getContext("2d")
      if (!offCtx) return

      offCtx.clearRect(0, 0, w, h)
      offCtx.font = `900 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
      offCtx.textAlign = "center"
      offCtx.textBaseline = "middle"

      const grad = offCtx.createLinearGradient(w * 0.1, 0, w * 0.9, 0)
      grad.addColorStop(0, "#10b981")
      grad.addColorStop(0.5, "#22d3ee")
      grad.addColorStop(1, "#60a5fa")
      offCtx.fillStyle = grad
      offCtx.fillText(text, w / 2, h / 2)

      const data = offCtx.getImageData(0, 0, w, h).data
      const step = w >= 600 ? 4 : 3
      const pxSize = Math.max(2, step - 1.1)
      const next: Particle[] = []

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4
          const a = data[i + 3]
          if (a < 110) continue
          next.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: `rgba(${data[i]},${data[i + 1]},${data[i + 2]},0.95)`,
            size: pxSize,
            delayUntil: 0,
          })
        }
      }

      particles = next
      setReady(true)
      draw(performance.now())
    }

    const draw = (now: number) => {
      rafId = null
      if (destroyed || !inView) return
      ctx.clearRect(0, 0, w, h)
      let moving = false

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dSq = dx * dx + dy * dy
          if (dSq < repelRadius * repelRadius && dSq > 0.01) {
            const d = Math.sqrt(dSq)
            const force = (1 - d / repelRadius) * 7.8
            p.vx += (dx / d) * force + (Math.random() - 0.5) * 2
            p.vy += (dy / d) * force + (Math.random() - 0.5) * 2
            p.delayUntil = now + 750 + Math.random() * 450
          }
        }

        if (now >= p.delayUntil) {
          p.vx += (p.homeX - p.x) * 0.095
          p.vy += (p.homeY - p.y) * 0.095
        } else {
          moving = true
        }

        p.vx *= 0.85
        p.vy *= 0.85
        p.x += p.vx
        p.y += p.vy

        if (
          Math.abs(p.x - p.homeX) > 0.25 ||
          Math.abs(p.y - p.homeY) > 0.25 ||
          Math.abs(p.vx) > 0.06 ||
          Math.abs(p.vy) > 0.06
        ) {
          moving = true
        }

        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }

      if (moving || pointer.active) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const wake = () => {
      if (rafId === null && inView && !destroyed && particles.length > 0) {
        rafId = window.requestAnimationFrame(draw)
      }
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

    buildParticles()
    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerenter", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    const ro = new ResizeObserver(() => buildParticles())
    ro.observe(wrap)

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) wake()
    })
    io.observe(wrap)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerenter", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
      ro.disconnect()
      io.disconnect()
    }
  }, [text, prefersReducedMotion])

  return (
    <div ref={wrapRef} className={`w-full flex flex-col items-center ${className}`}>
      {prefersReducedMotion ? (
        <span className="font-mono font-black text-3xl sm:text-5xl tracking-[0.14em] bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
          {text}
        </span>
      ) : (
        <>
          <span className="sr-only">{text}</span>
          <canvas
            ref={canvasRef}
            aria-hidden="true"
            className={`max-w-full cursor-crosshair transition-opacity duration-300 ${
              ready ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      )}
    </div>
  )
}
