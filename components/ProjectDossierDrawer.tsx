"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react"
import { DossierDiagram } from "./DossierDiagram"
import type { SecurityProject } from "../lib/data"

/** Verified hard metrics per flagship project (zero invented numbers). */
const METRICS: Record<string, Array<{ value: string; label: string }>> = {
  "Entropy Firewall": [
    { value: "24", label: "OWASP Rules" },
    { value: "8×", label: "Decode Layers" },
    { value: "<5 ms", label: "Local ONNX" },
    { value: "8", label: "Categories" },
  ],
  "Agentyc / Agent Sentinel": [
    { value: "6", label: "Policy Checks" },
    { value: "HMAC", label: "Agent Auth" },
    { value: "MCP", label: "Proxy Gate" },
    { value: "SQL", label: "Replay Log" },
  ],
  "Epimetheus Red": [
    { value: "6", label: "Integrations" },
    { value: "SQLite", label: "Sec Graph" },
    { value: "3", label: "Evidence Tiers" },
    { value: "MIT", label: "License" },
  ],
  "Agent Incident Tracker": [
    { value: "10", label: "Incidents" },
    { value: "100%", label: "Primary-Sourced" },
    { value: "RSS", label: "+ JSON Feed" },
    { value: "CC BY 4.0", label: "Dataset" },
  ],
  "Guardiant Security": [
    { value: "v0.2.0", label: "Release" },
    { value: "3", label: "Frameworks" },
    { value: "Node 20+", label: "Runtime" },
    { value: "MIT", label: "License" },
  ],
  "Atreides Framework": [
    { value: "TS", label: "TypeScript" },
    { value: "MCP", label: "Tool Boundary" },
    { value: "Compact", label: "Memory Layer" },
    { value: "Alpha", label: "Status" },
  ],
}

const STACK: Record<string, string[]> = {
  "Entropy Firewall": ["Python 3.11+", "ONNX", "Redis", "PostgreSQL", "Docker / K8s"],
  "Agentyc / Agent Sentinel": ["Python", "MCP Proxy", "OAuth", "HMAC", "SQL"],
  "Epimetheus Red": ["Python 3.11+", "FastAPI", "Pydantic", "SQLite", "CLI / Dashboard"],
  "Agent Incident Tracker": ["build.py", "JSON", "RSS", "GitHub Pages"],
  "Guardiant Security": ["TypeScript", "Node.js", "Multi-Agent CLI", "GH Actions"],
  "Atreides Framework": ["TypeScript", "MCP", "State Compaction"],
}

/**
 * Visual-first engineering tear-sheet drawer: hero banner, hard metrics,
 * bespoke architecture diagram, stack pills, and direct action links.
 */
export function ProjectDossierDrawer({
  projects,
  index,
  onClose,
  onSelectIndex,
}: {
  projects: SecurityProject[]
  index: number | null
  onClose: () => void
  onSelectIndex: (next: number) => void
}) {
  const project = index !== null ? projects[index] : null
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (index === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowRight") onSelectIndex((index + 1) % projects.length)
      else if (e.key === "ArrowLeft") onSelectIndex((index - 1 + projects.length) % projects.length)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [index, projects.length, onClose, onSelectIndex])

  if (!mounted || !project || index === null) return null

  const metrics = METRICS[project.title] ?? []
  const stack = STACK[project.title] ?? []

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <aside
        className="relative w-full max-w-2xl h-full bg-slate-950 border-l border-emerald-500/35 shadow-[-24px_0_80px_rgba(0,0,0,0.75)] overflow-y-auto flex flex-col dossier-slide-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 shrink-0"
        />

        {/* Sticky Header + Quick-switch Pills */}
        <div className="sticky top-0 z-10 border-b border-emerald-500/20 bg-slate-950/95 backdrop-blur-md px-5 py-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" aria-hidden="true" />
              <span className="text-cyan-300 font-semibold">SPEC #{String(index + 1).padStart(2, "0")}</span>
              <span className="text-gray-600">/</span>
              <span className="text-gray-400">{String(projects.length).padStart(2, "0")}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelectIndex((index - 1 + projects.length) % projects.length)}
                aria-label="Previous project"
                className="p-1.5 rounded-md border border-emerald-500/25 text-gray-300 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((index + 1) % projects.length)}
                aria-label="Next project"
                className="p-1.5 rounded-md border border-emerald-500/25 text-gray-300 hover:text-cyan-300 hover:border-cyan-400 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project dossier"
                className="p-1.5 rounded-md border border-emerald-500/25 text-gray-300 hover:text-red-300 hover:border-red-400 ml-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-0.5">
            {projects.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => onSelectIndex(i)}
                className={`shrink-0 px-2.5 py-1 rounded-full font-mono text-[10px] border transition-colors ${
                  i === index
                    ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200"
                    : "border-emerald-500/20 bg-black/50 text-gray-400 hover:text-emerald-200 hover:border-emerald-400/40"
                }`}
              >
                {p.title.split(" / ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Visual-First Body */}
        <div className="p-4 sm:p-5 space-y-3.5 font-mono flex-1">
          {/* Hero banner */}
          <div className="relative overflow-hidden rounded-xl border border-emerald-500/25 h-40 sm:h-44 bg-black">
            <Image
              src={project.img}
              alt={`${project.title} preview`}
              fill
              sizes="(min-width: 768px) 620px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <span className="inline-block text-[10px] px-2 py-0.5 rounded-full border border-cyan-400/50 bg-black/70 text-cyan-300 mb-1.5 backdrop-blur-sm">
                {project.tag}
              </span>
              <h3 id="dossier-title" className="text-xl sm:text-2xl font-bold text-white drop-shadow">
                {project.title}
              </h3>
            </div>
          </div>

          {/* Crisp 1-line summary */}
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{project.summary}</p>

          {/* Hard Metrics Strip */}
          {metrics.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-emerald-500/25 bg-black/60 px-3 py-3 text-center"
                >
                  <div className="text-lg sm:text-xl font-bold text-cyan-300 leading-none">
                    {m.value}
                  </div>
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider mt-1.5">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Custom SVG Architecture Diagram */}
          <DossierDiagram title={project.title} />

          {/* Stack Pills */}
          {stack.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] text-gray-500 uppercase tracking-wider mr-1">Stack:</span>
              {stack.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[10px] text-emerald-200/90"
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          {/* 1-line honest note */}
          <p className="text-[11px] text-amber-300/85 border-l-2 border-amber-400/50 pl-3 leading-relaxed">
            {project.dossier.limits}
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-emerald-400 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25 text-xs font-semibold transition-colors"
            >
              Open Project
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            {project.sourceUrl && project.sourceUrl !== project.url && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 text-xs transition-colors"
              >
                View Source
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Footer keyboard hints */}
        <div className="border-t border-emerald-500/20 px-5 py-2.5 font-mono text-[10px] text-gray-500 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">←</kbd>
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">→</kbd>
            <span>switch</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">esc</kbd>
            <span>close</span>
          </span>
        </div>
      </aside>
    </div>,
    document.body
  )
}
