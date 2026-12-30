"use client"

import { useEffect, useRef, useState } from "react"
import createGlobe from "cobe"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

const NEW_DELHI: [number, number] = [28.6139, 77.209]
const SF: [number, number] = [37.7749, -122.4194]
const LONDON: [number, number] = [51.5072, -0.1276]
const SINGAPORE: [number, number] = [1.3521, 103.8198]

/**
 * Tiny (~5 kB gzipped) interactive 3D dotted WebGL globe via `cobe` v2.
 * Centered on New Delhi (28.6139° N, 77.2090° E) with emerald/cyan palette,
 * remote-hub arcs, drag-to-rotate inertia, IntersectionObserver pausing, and
 * graceful fallback when WebGL is unavailable.
 */
export function CobeGlobe({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const pointerInteracting = useRef<number | null>(null)
  const pointerDelta = useRef(0)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let width = canvas.offsetWidth || 224
    let phi = 4.95 // Faces India / New Delhi initially
    let inView = true
    let destroyed = false
    let rafId: number | null = null
    let globe: ReturnType<typeof createGlobe> | null = null

    const onResize = () => {
      if (canvasRef.current) width = canvasRef.current.offsetWidth || 224
    }
    window.addEventListener("resize", onResize)

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: width * 2,
        height: width * 2,
        phi,
        theta: 0.28,
        dark: 1,
        diffuse: 1.25,
        mapSamples: 16000,
        mapBrightness: 5.5,
        baseColor: [0.06, 0.22, 0.18],
        markerColor: [0.13, 0.83, 0.93],
        glowColor: [0.05, 0.48, 0.36],
        arcColor: [0.06, 0.72, 0.5],
        arcWidth: 0.65,
        arcHeight: 0.28,
        markers: [
          { location: NEW_DELHI, size: 0.085 },
          { location: SF, size: 0.032 },
          { location: LONDON, size: 0.032 },
          { location: SINGAPORE, size: 0.032 },
        ],
        arcs: [
          { from: NEW_DELHI, to: SF },
          { from: NEW_DELHI, to: LONDON },
          { from: NEW_DELHI, to: SINGAPORE },
        ],
      })
    } catch {
      setFallback(true)
      window.removeEventListener("resize", onResize)
      return
    }

    const tick = () => {
      rafId = null
      if (destroyed || !inView || !globe) return
      if (pointerInteracting.current === null && !prefersReducedMotion) {
        phi += 0.004
      }
      globe.update({
        phi: phi + pointerDelta.current,
        width: width * 2,
        height: width * 2,
      })
      if (!prefersReducedMotion || pointerInteracting.current !== null) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const wake = () => {
      if (rafId === null && inView && !destroyed) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    if (!prefersReducedMotion) {
      wake()
    }

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView && !prefersReducedMotion) wake()
    })
    io.observe(canvas)

    const onDown = (e: PointerEvent) => {
      pointerInteracting.current = e.clientX - pointerDelta.current * 200
      canvas.style.cursor = "grabbing"
      wake()
    }
    const onUp = () => {
      pointerInteracting.current = null
      canvas.style.cursor = "grab"
    }
    const onMove = (e: PointerEvent) => {
      if (pointerInteracting.current !== null) {
        pointerDelta.current = (e.clientX - pointerInteracting.current) / 200
        if (prefersReducedMotion && globe) {
          globe.update({ phi: phi + pointerDelta.current, width: width * 2, height: width * 2 })
        }
      }
    }

    canvas.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    canvas.addEventListener("pointermove", onMove)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      io.disconnect()
      window.removeEventListener("resize", onResize)
      canvas.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("pointermove", onMove)
      globe?.destroy()
    }
  }, [prefersReducedMotion])

  if (fallback) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-full border border-emerald-500/30 bg-radial from-emerald-500/15 via-slate-950 to-black text-center font-mono ${className}`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee] mb-2" />
        <span className="text-[10px] text-cyan-300 font-bold">NEW DELHI</span>
        <span className="text-[9px] text-gray-500">28.61° N, 77.21° E</span>
      </div>
    )
  }

  return (
    <div className={`relative select-none ${className}`}>
      <canvas
        ref={canvasRef}
        aria-label="Interactive 3D dotted globe highlighting New Delhi, India"
        role="img"
        style={{
          width: "100%",
          height: "100%",
          contain: "layout paint size",
          cursor: "grab",
        }}
        className="block rounded-full"
      />
      <div className="pointer-events-none absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full border border-cyan-400/35 bg-slate-950/90 font-mono text-[9px] text-cyan-300 shadow-lg">
        DEL · 28.61°N 77.21°E
      </div>
    </div>
  )
}
