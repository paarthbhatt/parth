"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowUpRight, Flame, GitBranch, Star, Users, Activity } from "lucide-react"
import { CipherText } from "./CipherText"
import { useScrollReveal } from "../hooks/useScrollReveal"
import { ctfProfiles } from "../lib/data"
import type { ContributionDay, GitHubPayload } from "@/app/api/github/route"

const LEVEL_CLASSES: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "bg-slate-900/90 border-emerald-500/10 hover:border-emerald-400/50",
  1: "bg-emerald-950 border-emerald-500/30 hover:border-emerald-300/70",
  2: "bg-emerald-700/85 border-emerald-400/40 hover:border-emerald-200/80",
  3: "bg-emerald-500/90 border-emerald-300/60 shadow-[0_0_6px_rgba(16,185,129,0.28)] hover:border-cyan-200",
  4: "bg-cyan-400 border-cyan-200/80 shadow-[0_0_10px_rgba(34,211,238,0.45)] hover:border-white",
}

const LANG_COLORS = [
  "bg-emerald-400",
  "bg-cyan-400",
  "bg-blue-400",
  "bg-teal-400",
  "bg-slate-400",
]

const MONTH_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

function formatDayLabel(iso: string): string {
  const parts = iso.split("-").map(Number)
  if (parts.length !== 3) return iso
  const d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]))
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

function buildWeeks(days: ContributionDay[]): {
  weeks: Array<Array<ContributionDay | null>>
  monthLabels: Array<{ weekIdx: number; label: string }>
} {
  if (days.length === 0) return { weeks: [], monthLabels: [] }

  const first = days[0].date.split("-").map(Number)
  const firstDow = new Date(Date.UTC(first[0], first[1] - 1, first[2])).getUTCDay() // 0 = Sun
  const padded: Array<ContributionDay | null> = Array(firstDow).fill(null).concat(days)

  const weeks: Array<Array<ContributionDay | null>> = []
  for (let i = 0; i < padded.length; i += 7) {
    const col = padded.slice(i, i + 7)
    while (col.length < 7) col.push(null)
    weeks.push(col)
  }

  const monthLabels: Array<{ weekIdx: number; label: string }> = []
  let lastMonth = -1
  weeks.forEach((col, weekIdx) => {
    const anchor = col.find((c) => c !== null)
    if (!anchor) return
    const m = Number(anchor.date.split("-")[1]) - 1
    if (m !== lastMonth && !Number.isNaN(m)) {
      if (monthLabels.length === 0 || weekIdx - monthLabels[monthLabels.length - 1].weekIdx >= 2) {
        monthLabels.push({ weekIdx, label: MONTH_SHORT[m] ?? "" })
      }
      lastMonth = m
    }
  })

  return { weeks, monthLabels }
}

export function GitHubSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [data, setData] = useState<GitHubPayload | null>(null)
  const [error, setError] = useState(false)
  const [hovered, setHovered] = useState<ContributionDay | null>(null)

  useEffect(() => {
    const ac = new AbortController()
    fetch("/api/github", { signal: ac.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("unavailable"))))
      .then((json: GitHubPayload) => {
        setData(json)
        setError(false)
      })
      .catch((err) => {
        if (err?.name !== "AbortError") setError(true)
      })
    return () => ac.abort()
  }, [])

  const { weeks, monthLabels } = useMemo(
    () => buildWeeks(data?.contributions ?? []),
    [data?.contributions]
  )

  const monthByWeek = useMemo(() => {
    const map = new Map<number, string>()
    for (const m of monthLabels) map.set(m.weekIdx, m.label)
    return map
  }, [monthLabels])

  return (
    <section
      ref={ref}
      id="github"
      aria-labelledby="github-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="github-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="github" />
            </h2>
            <a
              href={data?.profileUrl ?? ctfProfiles.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-300 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" aria-hidden="true" />
              <span>@{data?.username ?? "paarthbhatt"}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 4 KPI Stat Tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
            <div className="rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-400/90 mb-1.5 sm:mb-2">
                <Activity className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Contributions (1y)</span>
              </div>
              <div className="text-xl sm:text-3xl font-black bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                {data ? data.totalContributions.toLocaleString() : error ? "—" : "…"}
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                {data ? `${data.activeDays} active days` : "fetching live feed"}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-cyan-400/90 mb-1.5 sm:mb-2">
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Current Streak</span>
              </div>
              <div className="text-xl sm:text-3xl font-black text-cyan-300">
                {data ? `${data.currentStreak}d` : error ? "—" : "…"}
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                {data ? `longest: ${data.longestStreak}d` : "rolling 365-day window"}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-emerald-400/90 mb-1.5 sm:mb-2">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Public Repos</span>
              </div>
              <div className="text-xl sm:text-3xl font-black text-gray-100">
                {data ? data.publicRepos : error ? "—" : "…"}
              </div>
              <p className="text-[11px] text-gray-400 mt-1 inline-flex items-center gap-2">
                {data ? (
                  <>
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                      {data.totalStars}
                    </span>
                    <span className="text-gray-600">·</span>
                    <span>{data.totalForks} forks</span>
                  </>
                ) : (
                  "stars & forks"
                )}
              </p>
            </div>

            <div className="rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-3 sm:p-4">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-cyan-400/90 mb-1.5 sm:mb-2">
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Followers</span>
              </div>
              <div className="text-xl sm:text-3xl font-black text-gray-100">
                {data ? data.followers : error ? "—" : "…"}
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                {data?.peakDay
                  ? `peak: ${data.peakDay.count} (${formatDayLabel(data.peakDay.date).split(",")[0]})`
                  : "peak day stats"}
              </p>
            </div>
          </div>

          {/* Contributions Heatmap */}
          <div className="rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <span className="text-xs font-bold text-emerald-300">
                Contribution Graph <span className="text-gray-500 font-normal">· last 12 months</span>
              </span>
              <span className="text-[11px] text-cyan-300/90 min-h-[1rem]" aria-live="polite">
                {hovered
                  ? `${hovered.count} contribution${hovered.count === 1 ? "" : "s"} on ${formatDayLabel(hovered.date)}`
                  : data
                    ? "hover a square to inspect"
                    : error
                      ? "telemetry unavailable"
                      : "syncing…"}
              </span>
            </div>

            {weeks.length > 0 ? (
              <div className="overflow-x-auto pb-2 -mx-1 px-1">
                <div className="inline-flex flex-col gap-1 min-w-max">
                  {/* Month labels row */}
                  <div className="flex items-center gap-[3px] pl-8 mb-0.5 text-[10px] text-gray-500">
                    {weeks.map((_, weekIdx) => (
                      <div key={weekIdx} className="w-[12px] sm:w-[13px] shrink-0 overflow-visible whitespace-nowrap">
                        {monthByWeek.get(weekIdx) ?? ""}
                      </div>
                    ))}
                  </div>

                  {/* Grid body */}
                  <div className="flex gap-1.5">
                    <div className="flex flex-col justify-between py-[2px] w-6 text-[9px] text-gray-500 shrink-0 select-none">
                      <span className="h-[12px] sm:h-[13px]" />
                      <span className="leading-none">Mon</span>
                      <span className="h-[12px] sm:h-[13px]" />
                      <span className="leading-none">Wed</span>
                      <span className="h-[12px] sm:h-[13px]" />
                      <span className="leading-none">Fri</span>
                      <span className="h-[12px] sm:h-[13px]" />
                    </div>

                    <div
                      className="flex gap-[3px]"
                      role="grid"
                      aria-label="GitHub contributions heatmap for the last year"
                      onMouseLeave={() => setHovered(null)}
                    >
                      {weeks.map((col, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-[3px]" role="row">
                          {col.map((day, dIdx) =>
                            day ? (
                              <button
                                key={day.date}
                                type="button"
                                role="gridcell"
                                aria-label={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDayLabel(day.date)}`}
                                onMouseEnter={() => setHovered(day)}
                                onFocus={() => setHovered(day)}
                                onBlur={() => setHovered(null)}
                                className={`w-[12px] h-[12px] sm:w-[13px] sm:h-[13px] rounded-[3px] border transition-transform duration-100 hover:scale-125 focus-visible:scale-125 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-300 ${LEVEL_CLASSES[day.level]}`}
                              />
                            ) : (
                              <span
                                key={`pad-${wIdx}-${dIdx}`}
                                aria-hidden="true"
                                className="w-[12px] h-[12px] sm:w-[13px] sm:h-[13px]"
                              />
                            )
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : error ? (
              <div className="py-10 text-center text-xs text-gray-500">
                Live GitHub telemetry is temporarily unreachable.{" "}
                <a
                  href={ctfProfiles.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyan-300 hover:underline"
                >
                  View profile on GitHub ↗
                </a>
              </div>
            ) : (
              <div className="h-[124px] rounded-lg bg-slate-900/40 border border-emerald-500/10 motion-safe:animate-pulse" />
            )}

            {/* Legend & source meta */}
            <div className="mt-3 pt-3 border-t border-emerald-500/15 flex flex-wrap items-center justify-between gap-3 text-[10px] text-gray-500">
              <span>
                {data
                  ? `source: ${data.source === "graphql" ? "GitHub GraphQL" : "GitHub public"} · cached 30m`
                  : "proxied via /api/github (CSP-safe)"}
              </span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                {([0, 1, 2, 3, 4] as const).map((lvl) => (
                  <span
                    key={lvl}
                    aria-hidden="true"
                    className={`w-[11px] h-[11px] rounded-[2px] border ${LEVEL_CLASSES[lvl]}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>
          </div>

          {/* Language distribution bar */}
          {data && data.topLanguages.length > 0 && (
            <div className="mt-4 rounded-xl border border-emerald-500/15 bg-black/45 px-4 py-3.5">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-wider text-gray-400 mb-2">
                <span>Top Languages (own repos)</span>
                <span className="text-gray-600">by repository count</span>
              </div>
              <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-900 gap-[2px]">
                {data.topLanguages.map((lang, i) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.percent}% (${lang.count} repos)`}
                    className={`h-full first:rounded-l-full last:rounded-r-full ${LANG_COLORS[i % LANG_COLORS.length]}`}
                    style={{ width: `${Math.max(lang.percent, 4)}%` }}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-gray-300">
                {data.topLanguages.map((lang, i) => (
                  <span key={lang.name} className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${LANG_COLORS[i % LANG_COLORS.length]}`}
                    />
                    <span>{lang.name}</span>
                    <span className="text-gray-500">{lang.percent}%</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
