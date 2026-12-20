"use client"

import { useEffect, useRef } from "react"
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
  core?: boolean
}

/**
 * Detailed procedural pixel-dispersion emblem:
 * Multi-ring hexagonal Firewall Shield with perimeter calibration ticks,
 * beveled inner frame, and a 3-layer neural mesh (input -> hidden -> output)
 * converging on a central glowing node. Scatters on hover and reforms smoothly.
 */
export function FirewallShieldCanvas({ size = 236 }: { size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    const off = document.createElement("canvas")
    off.width = size
    off.height = size
    const o = off.getContext("2d")
    if (!o) return

    const cx = size / 2
    const cy = size / 2
    const hexPath = (r: number, rot = -Math.PI / 2) => {
      o.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i + rot
        const px = cx + r * Math.cos(angle)
        const py = cy + r * Math.sin(angle)
        if (i === 0) o.moveTo(px, py)
        else o.lineTo(px, py)
      }
      o.closePath()
    }

    // 1. Subtle perimeter radar ring with degree tick marks
    const tickR1 = size * 0.465
    const tickR2 = size * 0.488
    for (let i = 0; i < 36; i++) {
      const a = (Math.PI * 2 * i) / 36
      const major = i % 6 === 0
      o.strokeStyle = major ? "rgba(34,211,238,0.85)" : "rgba(16,185,129,0.4)"
      o.lineWidth = major ? 2 : 1.1
      o.beginPath()
      o.moveTo(cx + (major ? tickR1 - 4 : tickR1) * Math.cos(a), cy + (major ? tickR1 - 4 : tickR1) * Math.sin(a))
      o.lineTo(cx + tickR2 * Math.cos(a), cy + tickR2 * Math.sin(a))
      o.stroke()
    }

    // 2. Outer beveled hexagonal firewall barrier
    const shieldGrad = o.createLinearGradient(size * 0.1, 0, size * 0.9, size)
    shieldGrad.addColorStop(0, "#34d399")
    shieldGrad.addColorStop(0.5, "#22d3ee")
    shieldGrad.addColorStop(1, "#60a5fa")
    o.strokeStyle = shieldGrad
    o.lineWidth = 4.5
    hexPath(size * 0.41)
    o.stroke()

    // Corner anchor diamonds on outer hex
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2
      const vx = cx + size * 0.41 * Math.cos(a)
      const vy = cy + size * 0.41 * Math.sin(a)
      o.fillStyle = i % 2 === 0 ? "#34d399" : "#22d3ee"
      o.beginPath()
      o.arc(vx, vy, 3.8, 0, Math.PI * 2)
      o.fill()
    }

    // 3. Inner recessed dashed hex gate + faint fill
    o.save()
    o.fillStyle = "rgba(6, 78, 59, 0.18)"
    hexPath(size * 0.34)
    o.fill()
    o.strokeStyle = "rgba(16,185,129,0.72)"
    o.lineWidth = 2
    o.setLineDash([7, 4])
    hexPath(size * 0.34)
    o.stroke()
    o.restore()

    // 4. Inner concentric core ring
    o.strokeStyle = "rgba(96,165,250,0.55)"
    o.lineWidth = 1.6
    o.beginPath()
    o.arc(cx, cy, size * 0.125, 0, Math.PI * 2)
    o.stroke()

    // 5. Detailed 3-layer Neural Mesh (top/bottom symmetry + input/hidden/output)
    const leftNodes: [number, number][] = [
      [cx - size * 0.23, cy - size * 0.11],
      [cx - size * 0.24, cy],
      [cx - size * 0.23, cy + size * 0.11],
    ]
    const midTopBot: [number, number][] = [
      [cx - size * 0.1, cy - size * 0.21],
      [cx + size * 0.1, cy - size * 0.21],
      [cx - size * 0.11, cy - size * 0.08],
      [cx + size * 0.11, cy - size * 0.08],
      [cx - size * 0.11, cy + size * 0.08],
      [cx + size * 0.11, cy + size * 0.08],
      [cx - size * 0.1, cy + size * 0.21],
      [cx + size * 0.1, cy + size * 0.21],
    ]
    const rightNodes: [number, number][] = [
      [cx + size * 0.23, cy - size * 0.11],
      [cx + size * 0.24, cy],
      [cx + size * 0.23, cy + size * 0.11],
    ]
    const core: [number, number] = [cx, cy]

    const drawEdge = (a: [number, number], b: [number, number], color: string, width = 1.35) => {
      o.strokeStyle = color
      o.lineWidth = width
      o.beginPath()
      o.moveTo(a[0], a[1])
      o.lineTo(b[0], b[1])
      o.stroke()
    }

    // Input -> Hidden mesh
    drawEdge(leftNodes[0], midTopBot[0], "rgba(16,185,129,0.7)")
    drawEdge(leftNodes[0], midTopBot[2], "rgba(34,211,238,0.85)", 1.6)
    drawEdge(leftNodes[1], midTopBot[2], "rgba(52,211,153,0.85)", 1.6)
    drawEdge(leftNodes[1], midTopBot[4], "rgba(52,211,153,0.85)", 1.6)
    drawEdge(leftNodes[2], midTopBot[4], "rgba(34,211,238,0.85)", 1.6)
    drawEdge(leftNodes[2], midTopBot[6], "rgba(16,185,129,0.7)")

    // Hidden -> Output mesh
    drawEdge(midTopBot[1], rightNodes[0], "rgba(96,165,250,0.7)")
    drawEdge(midTopBot[3], rightNodes[0], "rgba(34,211,238,0.85)", 1.6)
    drawEdge(midTopBot[3], rightNodes[1], "rgba(96,165,250,0.85)", 1.6)
    drawEdge(midTopBot[5], rightNodes[1], "rgba(96,165,250,0.85)", 1.6)
    drawEdge(midTopBot[5], rightNodes[2], "rgba(34,211,238,0.85)", 1.6)
    drawEdge(midTopBot[7], rightNodes[2], "rgba(96,165,250,0.7)")

    // Cross links & spokes to core
    drawEdge(midTopBot[0], midTopBot[1], "rgba(52,211,153,0.6)")
    drawEdge(midTopBot[6], midTopBot[7], "rgba(96,165,250,0.6)")
    drawEdge(midTopBot[0], midTopBot[2], "rgba(34,211,238,0.65)")
    drawEdge(midTopBot[1], midTopBot[3], "rgba(34,211,238,0.65)")
    drawEdge(midTopBot[4], midTopBot[6], "rgba(34,211,238,0.65)")
    drawEdge(midTopBot[5], midTopBot[7], "rgba(34,211,238,0.65)")
    drawEdge(midTopBot[2], midTopBot[3], "rgba(34,211,238,0.5)")
    drawEdge(midTopBot[4], midTopBot[5], "rgba(34,211,238,0.5)")
    drawEdge(midTopBot[2], midTopBot[4], "rgba(16,185,129,0.5)")
    drawEdge(midTopBot[3], midTopBot[5], "rgba(96,165,250,0.5)")

    for (const n of [midTopBot[2], midTopBot[3], midTopBot[4], midTopBot[5], leftNodes[1], rightNodes[1]]) {
      drawEdge(n, core, "rgba(52,211,153,0.92)", 1.7)
    }

    // Draw nodes with crisp outer halos
    const drawNode = (pt: [number, number], r: number, col: string) => {
      o.fillStyle = col
      o.beginPath()
      o.arc(pt[0], pt[1], r, 0, Math.PI * 2)
      o.fill()
    }
    leftNodes.forEach((n) => drawNode(n, 4.2, "#34d399"))
    rightNodes.forEach((n) => drawNode(n, 4.2, "#60a5fa"))
    midTopBot.forEach((n, idx) => drawNode(n, idx >= 2 && idx <= 5 ? 4.8 : 3.6, "#22d3ee"))
    drawNode(core, 9.5, "#10b981")
    drawNode(core, 4.5, "#ecfeff")

    // Sample into higher-density square pixels
    const data = o.getImageData(0, 0, size, size).data
    const step = 3
    const particles: Particle[] = []
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        const idx = (y * size + x) * 4
        const a = data[idx + 3]
        if (a < 65) continue
        const isCore = Math.hypot(x - cx, y - cy) < 11
        particles.push({
          homeX: x,
          homeY: y,
          x,
          y,
          vx: 0,
          vy: 0,
          color: `rgba(${data[idx]},${data[idx + 1]},${data[idx + 2]},${Math.min(1, (a / 255) * 1.05).toFixed(2)})`,
          size: isCore ? 2.4 : 2.15,
          delayUntil: 0,
          core: isCore,
        })
      }
    }

    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, size, size)
      for (const p of particles) {
        ctx.fillStyle = p.color
        ctx.fillRect(p.homeX, p.homeY, p.size, p.size)
      }
      return
    }

    let rafId: number | null = null
    let destroyed = false
    let inView = true
    const pointer = { x: -9999, y: -9999, active: false }
    const repelRadius = 52

    const draw = (now: number) => {
      rafId = null
      if (destroyed || !inView) return
      ctx.clearRect(0, 0, size, size)
      let moving = false

      // Subtle living pulse on the core halo
      const pulse = 0.55 + Math.sin(now / 650) * 0.25
      const glow = ctx.createRadialGradient(cx, cy, 4, cx, cy, size * 0.22)
      glow.addColorStop(0, `rgba(34,211,238,${(pulse * 0.26).toFixed(3)})`)
      glow.addColorStop(1, "rgba(16,185,129,0)")
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(cx, cy, size * 0.22, 0, Math.PI * 2)
      ctx.fill()

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (pointer.active) {
          const dx = p.x - pointer.x
          const dy = p.y - pointer.y
          const dSq = dx * dx + dy * dy
          if (dSq < repelRadius * repelRadius && dSq > 0.01) {
            const d = Math.sqrt(dSq)
            const f = (1 - d / repelRadius) * 7.2
            p.vx += (dx / d) * f + (Math.random() - 0.5) * 1.5
            p.vy += (dy / d) * f + (Math.random() - 0.5) * 1.5
            p.delayUntil = now + 850 + Math.random() * 450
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
          Math.abs(p.vx) > 0.05 ||
          Math.abs(p.vy) > 0.05
        ) {
          moving = true
        }

        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }

      if (moving || pointer.active || inView) {
        rafId = window.requestAnimationFrame(draw)
      }
    }

    const wake = () => {
      if (rafId === null && inView && !destroyed) {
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

    canvas.addEventListener("pointermove", onMove)
    canvas.addEventListener("pointerenter", onMove)
    canvas.addEventListener("pointerleave", onLeave)

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      if (inView) wake()
    })
    io.observe(canvas)
    rafId = window.requestAnimationFrame(draw)

    return () => {
      destroyed = true
      if (rafId !== null) window.cancelAnimationFrame(rafId)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerenter", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
      io.disconnect()
    }
  }, [size, prefersReducedMotion])

  return (
    <div className="flex flex-col items-center justify-center">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Interactive hexagonal firewall shield and neural mesh emblem"
        className="cursor-crosshair"
      />
    </div>
  )
}
