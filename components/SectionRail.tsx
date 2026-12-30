"use client"

import { useEffect, useState } from "react"

const RAIL_SECTIONS = [
  { id: "hero", label: "00", name: "Hero" },
  { id: "about", label: "01", name: "About" },
  { id: "experience", label: "02", name: "Experience" },
  { id: "projects", label: "03", name: "Projects" },
  { id: "owasp", label: "04", name: "OWASP LLM" },
  { id: "github", label: "05", name: "GitHub" },
  { id: "writeups", label: "06", name: "Write-ups" },
  { id: "skills", label: "07", name: "Skills" },
  { id: "achievements", label: "08", name: "Wins" },
  { id: "certifications", label: "09", name: "Certs" },
  { id: "posture", label: "10", name: "Posture" },
  { id: "contact", label: "11", name: "Contact" },
]

/**
 * Sticky vertical section minimap & scroll progress rail on desktop right edge.
 * Hidden on smaller screens so it never crowds content.
 */
export function SectionRail() {
  const [activeId, setActiveId] = useState("hero")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const max = Math.max(1, doc.scrollHeight - window.innerHeight)
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)))

      let current = "hero"
      for (const s of RAIL_SECTIONS) {
        const el = s.id === "hero" ? document.getElementById("main-content") : document.getElementById(s.id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= window.innerHeight * 0.35) current = s.id
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  const jump = (id: string) => {
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <nav
      aria-label="Section navigation rail"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
    >
      <div className="relative flex flex-col items-end gap-1.5 pr-3">
        {/* Continuous vertical track + live fill */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-1 bottom-1 w-px bg-emerald-500/20 rounded-full overflow-hidden"
        >
          <div
            className="w-full bg-gradient-to-b from-emerald-400 via-cyan-400 to-blue-400 transition-all duration-150"
            style={{ height: `${Math.round(progress * 100)}%` }}
          />
        </div>

        {RAIL_SECTIONS.map((s) => {
          const isActive = activeId === s.id
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => jump(s.id)}
              aria-current={isActive ? "location" : undefined}
              className="group flex items-center gap-2 font-mono text-[10px] py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded px-1"
            >
              <span
                className={`transition-all duration-200 ${
                  isActive
                    ? "text-cyan-300 opacity-100 translate-x-0 font-semibold"
                    : "text-gray-400 opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {s.name}
              </span>
              <span
                className={`transition-colors ${
                  isActive ? "text-emerald-300 font-bold" : "text-gray-600 group-hover:text-emerald-400"
                }`}
              >
                {s.label}
              </span>
            </button>
          )
        })}
      </div>
      <span className="font-mono text-[9px] text-emerald-500/60 pr-2">
        {Math.round(progress * 100)}%
      </span>
    </nav>
  )
}
