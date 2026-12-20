"use client"

import { useEffect, useRef, useState } from "react"
import {
  Home,
  User,
  Briefcase,
  FolderGit2,
  BookOpen,
  Mail,
  Box,
  Search,
  ScanEye,
} from "lucide-react"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"

type DockItem = {
  id: string
  label: string
  icon: typeof Home
  action: () => void
  active?: boolean
  dividerBefore?: boolean
}

/**
 * Spring-physics magnetic floating nav dock (macOS / Raycast inspired).
 * Cosine-falloff scale tracks cursor X position across the glass pill.
 */
export function MagneticDock({
  show3D,
  xrayOn,
  onToggle3D,
  onOpenPalette,
  onToggleXray,
}: {
  show3D: boolean
  xrayOn: boolean
  onToggle3D: () => void
  onOpenPalette: () => void
  onToggleXray: () => void
}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const dockRef = useRef<HTMLDivElement>(null)
  const [mouseX, setMouseX] = useState<number | null>(null)
  const [activeSec, setActiveSec] = useState("hero")
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  useEffect(() => {
    const ids = ["about", "experience", "projects", "writeups", "contact"]
    const onScroll = () => {
      let current = "hero"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) {
          current = id
        }
      }
      setActiveSec(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const jump = (id: string) => () => {
    if (id === "hero") window.scrollTo({ top: 0, behavior: "smooth" })
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const items: DockItem[] = [
    { id: "hero", label: "Home", icon: Home, action: jump("hero"), active: activeSec === "hero" },
    { id: "about", label: "About", icon: User, action: jump("about"), active: activeSec === "about" },
    { id: "experience", label: "Experience", icon: Briefcase, action: jump("experience"), active: activeSec === "experience" },
    { id: "projects", label: "Projects", icon: FolderGit2, action: jump("projects"), active: activeSec === "projects" },
    { id: "writeups", label: "Write-ups", icon: BookOpen, action: jump("writeups"), active: activeSec === "writeups" },
    { id: "contact", label: "Contact", icon: Mail, action: jump("contact"), active: activeSec === "contact" },
    { id: "3d", label: show3D ? "Exit 3D" : "3D Mode", icon: Box, action: onToggle3D, active: show3D, dividerBefore: true },
    { id: "palette", label: "Ctrl+K", icon: Search, action: onOpenPalette },
    { id: "xray", label: xrayOn ? "Exit X-Ray" : "X-Ray", icon: ScanEye, action: onToggleXray, active: xrayOn },
  ]

  return (
    <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-40 pointer-events-none">
      <div
        ref={dockRef}
        role="toolbar"
        aria-label="Quick navigation dock"
        onMouseMove={(e) => {
          if (prefersReducedMotion) return
          const rect = dockRef.current?.getBoundingClientRect()
          if (rect) setMouseX(e.clientX - rect.left)
        }}
        onMouseLeave={() => {
          setMouseX(null)
          setHoveredId(null)
        }}
        className="pointer-events-auto flex items-end gap-1.5 px-3 py-2 rounded-2xl border border-emerald-500/30 bg-slate-950/75 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_24px_rgba(16,185,129,0.12)]"
      >
        {items.map((item, idx) => {
          // Approximate horizontal center of each button for smooth cosine falloff magnification.
          const centerOffset = idx * 44 + 22 + (idx >= 6 ? 12 : 0)
          let scale = 1
          let lift = 0
          if (mouseX !== null && !prefersReducedMotion) {
            const dist = Math.abs(mouseX - centerOffset)
            const radius = 105
            if (dist < radius) {
              const norm = Math.cos((dist / radius) * (Math.PI / 2))
              scale = 1 + norm * 0.42
              lift = norm * 8
            }
          }

          return (
            <div key={item.id} className="flex items-end">
              {item.dividerBefore && (
                <div aria-hidden="true" className="w-px h-7 bg-emerald-500/25 mx-1.5 mb-1.5" />
              )}
              <div className="relative flex flex-col items-center">
                {hoveredId === item.id && (
                  <span className="absolute -top-9 whitespace-nowrap px-2 py-0.5 rounded-md border border-emerald-500/30 bg-black/90 font-mono text-[10px] text-emerald-200 shadow-lg pointer-events-none">
                    {item.label}
                  </span>
                )}
                <button
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onBlur={() => setHoveredId(null)}
                  aria-label={item.label}
                  aria-pressed={item.id === "3d" || item.id === "xray" ? item.active : undefined}
                  style={{
                    transform: `translateY(-${lift.toFixed(1)}px) scale(${scale.toFixed(3)})`,
                    transformOrigin: "bottom center",
                    transition: mouseX === null ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)" : "transform 60ms linear",
                  }}
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    item.active
                      ? "border-cyan-400/70 bg-cyan-500/20 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.28)]"
                      : "border-emerald-500/20 bg-black/60 text-gray-300 hover:border-emerald-400/60 hover:text-emerald-200"
                  }`}
                >
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                </button>
                <span
                  aria-hidden="true"
                  className={`w-1 h-1 rounded-full mt-1 transition-opacity ${
                    item.active ? "bg-cyan-400 opacity-100" : "opacity-0"
                  }`}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
