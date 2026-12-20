"use client"

import { useRef, useState, type ReactNode } from "react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

/**
 * Adds a subtle 3D perspective tilt (±4.5deg) and cursor-tracking radial
 * spotlight glow around project cards. Disabled gracefully for reduced motion.
 */
export function SpotlightTiltCard({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()
  const [style, setStyle] = useState<{
    transform: string
    glowX: number
    glowY: number
    active: boolean
  }>({
    transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
    glowX: 50,
    glowY: 50,
    active: false,
  })

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / Math.max(1, rect.width)
    const py = (e.clientY - rect.top) / Math.max(1, rect.height)
    const rx = (0.5 - py) * 9
    const ry = (px - 0.5) * 9
    setStyle({
      transform: `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`,
      glowX: px * 100,
      glowY: py * 100,
      active: true,
    })
  }

  const onLeave = () => {
    setStyle({
      transform: "perspective(900px) rotateX(0deg) rotateY(0deg)",
      glowX: 50,
      glowY: 50,
      active: false,
    })
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{
        transform: style.transform,
        transition: style.active ? "transform 90ms ease-out" : "transform 320ms ease-out",
        willChange: "transform",
      }}
      className={`relative rounded-lg ${className}`}
    >
      {children}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-lg transition-opacity duration-200 z-20"
          style={{
            opacity: style.active ? 1 : 0,
            background: `radial-gradient(280px circle at ${style.glowX}% ${style.glowY}%, rgba(34,211,238,0.16), rgba(16,185,129,0.06) 45%, transparent 72%)`,
          }}
        />
      )}
    </div>
  )
}
