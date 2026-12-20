"use client"

import { useEffect, useState } from "react"
import { Activity, GitCommitHorizontal, ArrowUpRight } from "lucide-react"

type RepoSnap = { name: string; pushed_at: string; html_url: string; language: string | null }
type IncidentSnap = { count: number; latestTitle: string; latestDate: string }

function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diffMs / 60000)
  if (mins < 60) return `${Math.max(1, mins)}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 48) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

/**
 * Live Bento data tiles pulling real-time status from:
 * 1) GitHub public API (most recently pushed repos)
 * 2) agent-incident-tracker/incidents.json (live registry count & latest entry)
 * Fails gracefully with accurate static fallbacks if rate-limited/offline.
 */
export function LiveTelemetryTiles() {
  const [repos, setRepos] = useState<RepoSnap[] | null>(null)
  const [incidents, setIncidents] = useState<IncidentSnap>({
    count: 10,
    latestTitle: "Primary-source registry live",
    latestDate: "CC BY 4.0 · RSS",
  })

  useEffect(() => {
    const ac = new AbortController()

    fetch("https://api.github.com/users/paarthbhatt/repos?sort=pushed&per_page=4", {
      signal: ac.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepos(
            data.slice(0, 3).map((d) => ({
              name: String(d.name),
              pushed_at: String(d.pushed_at),
              html_url: String(d.html_url),
              language: d.language ? String(d.language) : null,
            }))
          )
        }
      })
      .catch(() => {})

    fetch("https://paarthbhatt.github.io/agent-incident-tracker/incidents.json", {
      signal: ac.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const list = Array.isArray(data?.incidents) ? data.incidents : Array.isArray(data) ? data : null
        if (list && list.length > 0) {
          const sorted = [...list].sort((a, b) =>
            String(b.disclosure_date || b.date || "").localeCompare(String(a.disclosure_date || a.date || ""))
          )
          const top = sorted[0]
          setIncidents({
            count: list.length,
            latestTitle: String(top?.title || top?.name || "Latest documented agent incident"),
            latestDate: String(top?.disclosure_date || top?.date || "Primary source"),
          })
        }
      })
      .catch(() => {})

    return () => ac.abort()
  }, [])

  return (
    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
      {/* Live GitHub activity tile */}
      <div className="rounded-xl border border-emerald-500/25 bg-black/75 backdrop-blur-sm p-4 font-mono">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <GitCommitHorizontal className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span className="text-xs font-bold text-emerald-300">Recent GitHub pushes</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-400/90">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
            live
          </span>
        </div>

        <ul className="space-y-2 text-xs">
          {(repos ?? [
            { name: "Agentyc", pushed_at: "", html_url: "https://github.com/paarthbhatt/Agentyc", language: "Python" },
            { name: "epimetheus-core", pushed_at: "", html_url: "https://github.com/paarthbhatt/epimetheus-core", language: "Python" },
            { name: "entropy-firewall", pushed_at: "", html_url: "https://github.com/paarthbhatt/entropy-firewall", language: "Python" },
          ]).map((r) => (
            <li key={r.name}>
              <a
                href={r.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 rounded px-2 py-1.5 border border-emerald-500/15 bg-emerald-500/5 hover:border-emerald-400/50 transition-colors"
              >
                <span className="text-gray-200 truncate">{r.name}</span>
                <span className="flex items-center gap-2 shrink-0 text-[10px] text-gray-400">
                  {r.language && <span className="text-cyan-400/80">{r.language}</span>}
                  <span>{r.pushed_at ? timeAgo(r.pushed_at) : "active"}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Live agent-incident-tracker counter tile */}
      <a
        href="https://paarthbhatt.github.io/agent-incident-tracker/"
        target="_blank"
        rel="noopener noreferrer"
        className="group rounded-xl border border-cyan-500/25 bg-black/75 backdrop-blur-sm p-4 font-mono flex flex-col justify-between gap-3 hover:border-cyan-400/60 transition-colors"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <span className="text-xs font-bold text-cyan-300">agent-incident-tracker</span>
          </div>
          <ArrowUpRight className="w-4 h-4 text-cyan-400/70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>

        <div className="flex items-baseline gap-3">
          <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            {incidents.count}
          </span>
          <span className="text-[11px] text-gray-400 leading-snug">
            documented AI-agent security incidents (primary-source links only)
          </span>
        </div>

        <div className="text-[10px] text-gray-400 border-t border-cyan-500/15 pt-2 truncate">
          <span className="text-cyan-400">latest: </span>
          {incidents.latestTitle} <span className="text-gray-500">· {incidents.latestDate}</span>
        </div>
      </a>
    </div>
  )
}
