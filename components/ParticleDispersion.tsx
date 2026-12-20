"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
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
 * Interactive pixel-dispersion portrait rendered on HTML5 canvas.
 * Samples `src` into crisp emerald/cyan-tinted square pixels that scatter
 * when the pointer moves through them and smoothly reform after a brief pause.
 * Falls back cleanly to a static <Image> under prefers-reduced-motion or
 * if canvas sampling fails.
 */
export function ParticleDispersion({
  src,
  alt,
  className = "",
}: {
  src: string
  alt: string
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion || failed) return
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) {
      setFailed(true)
      return
    }

    let rafId: number | null = null
    let destroyed = false
    let inView = true
    let particles: Particle[] = []
    let size = 160
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const pointer = { x: -9999, y: -9999, active: false }
    const repelRadius = 42

    const sampleImage = (img: HTMLImageElement) => {
      const rect = container.getBoundingClientRect()
      size = Math.max(96, Math.round(rect.width || 160))

      canvas.width = size * dpr
      canvas.height = size * dpr
      canvas.style.width = `${size}px`
      canvas.style.height = `${size}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // Sample onto an offscreen canvas clipped to a circle to match the portrait frame.
      const step = size >= 150 ? 4 : 3
      const off = document.createElement("canvas")
      off.width = size
      off.height = size
      const offCtx = off.getContext("2d")
      if (!offCtx) return

      offCtx.clearRect(0, 0, size, size)
      offCtx.save()
      offCtx.beginPath()
      offCtx.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2)
      offCtx.clip()

      // Object-fit: cover crop
      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight)
      let drawW = size
      let drawH = size
      let offsetX = 0
      let offsetY = 0
      if (imgAspect > 1) {
        drawW = size * imgAspect
        offsetX = -(drawW - size) / 2
      } else {
        drawH = size / imgAspect
        offsetY = -(drawH - size) / 2
      }
      offCtx.drawImage(img, offsetX, offsetY, drawW, drawH)
      offCtx.restore()

      const data = offCtx.getImageData(0, 0, size, size).data
      const next: Particle[] = []
      const pxSize = Math.max(2, step - 0.8)

      for (let y = 0; y < size; y += step) {
        for (let x = 0; x < size; x += step) {
          const i = (y * size + x) * 4
          const a = data[i + 3]
          if (a < 80) continue
          const r = data[i]
          const g = data[i + 1]
          const b = data[i + 2]
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255

          // Blend original likeness with subtle emerald/cyan duotone so it matches the site palette.
          const tr = Math.round(r * 0.52 + lum * 18)
          const tg = Math.round(g * 0.62 + lum * 102)
          const tb = Math.round(b * 0.58 + lum * 88)

          next.push({
            homeX: x,
            homeY: y,
            x,
            y,
            vx: 0,
            vy: 0,
            color: `rgba(${Math.min(255, tr)},${Math.min(255, tg)},${Math.min(255, tb)},${(a / 255).toFixed(2)})`,
            size: pxSize,
            delayUntil: 0,
          })
        }
      }

      particles = next
      setReady(true)
      drawFrame(performance.now())
    }

    const drawFrame = (now: number) => {
      rafId = null
      if (destroyed || !inView) return

      ctx.clearRect(0, 0, size, size)
      let moving = false

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < repelRadius * repelRadius && distSq > 0.01) {
            const dist = Math.sqrt(distSq)
            const force = (1 - dist / repelRadius) * 6.5
            p.vx += (dx / dist) * force + (Math.random() - 0.5) * 1.4
            p.vy += (dy / dist) * force + (Math.random() - 0.5) * 1.4
            // Short scatter hang-time before snapping back home.
            p.delayUntil = now + 900 + Math.random() * 500
          }
        }

        if (now >= p.delayUntil) {
          p.vx += (p.homeX - p.x) * 0.085
          p.vy += (p.homeY - p.y) * 0.085
        } else {
          moving = true
        }

        p.vx *= 0.86
        p.vy *= 0.86
        p.x += p.vx
        p.y += p.vy

        if (
          Math.abs(p.x - p.homeX) > 0.25 ||
          Math.abs(p.y - p.homeY) > 0.25 ||
          Math.abs(p.vx) > 0.05 ||
          Math.abs(p.vy) > 0.05
        ) {
          moving = true
        }

        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }

      if (moving || pointer.active) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    const wake = () => {
      if (rafId === null && inView && !destroyed && particles.length > 0) {
        rafId = window.requestAnimationFrame(drawFrame)
      }
    }

    const img = new window.Image()
    img.crossOrigin = "anonymous"
    img.src = src
    img.onload = () => {
      if (!destroyed) sampleImage(img)
    }
    img.onerror = () => {
      if (!destroyed) setFailed(true)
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
    const onResize = () => {
      if (img.complete && img.naturalWidth > 0) sampleImage(img)
    }

    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerenter", onMove)
    canvas.addEventListener("pointerleave", onLeave)
    window.addEventListener("resize", onResize)

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) wake()
    })
    io.observe(container)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerenter", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
      window.removeEventListener("resize", onResize)
      io.disconnect()
    }
  }, [src, prefersReducedMotion, failed])

  return (
    <div
      ref={containerRef}
      className={`relative rounded-full overflow-hidden border-2 border-emerald-500 shadow-[0_0_40px_rgba(16,185,129,0.5)] bg-black ${className}`}
      title="Move your cursor over the portrait"
    >
      <Image
        src={src}
        alt={alt}
        width={400}
        height={400}
        sizes="(min-width: 1024px) 160px, (min-width: 768px) 128px, (min-width: 640px) 112px, 96px"
        priority
        fetchPriority="high"
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          ready && !prefersReducedMotion && !failed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />
      {!prefersReducedMotion && !failed && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full cursor-crosshair transition-opacity duration-300 ${
            ready ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  )
}
