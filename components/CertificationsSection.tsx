"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, RotateCcw, CheckCircle2 } from "lucide-react"
import { CipherText } from "./CipherText"
import { certificationsHighlight, certificationsOther } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

type AxisKey = "ai" | "cti" | "net" | "soc" | "dev"

type CertMeta = {
  id: string
  code: string
  track: "core" | "ai"
  yearLabel: string
  order: number
  dataIndex: number
  axes: Record<AxisKey, number>
}

const AXES: Array<{ key: AxisKey; label: string }> = [
  { key: "ai", label: "AI Security" },
  { key: "cti", label: "Threat Intel" },
  { key: "net", label: "Network / ICS" },
  { key: "soc", label: "SOC & IR" },
  { key: "dev", label: "DevSecOps" },
]

/** Factual capability mapping aligned strictly to each credential's syllabus. */
const CERT_META: CertMeta[] = [
  {
    id: "ics",
    code: "ICS-3",
    track: "core",
    yearLabel: "2025",
    order: 0,
    dataIndex: 0,
    axes: { ai: 15, cti: 55, net: 95, soc: 50, dev: 25 },
  },
  {
    id: "cisco",
    code: "CISCO-JCA",
    track: "core",
    yearLabel: "2025",
    order: 1,
    dataIndex: 1,
    axes: { ai: 20, cti: 65, net: 85, soc: 92, dev: 35 },
  },
  {
    id: "arcx",
    code: "ARCX-CTI",
    track: "core",
    yearLabel: "2025",
    order: 2,
    dataIndex: 2,
    axes: { ai: 20, cti: 95, net: 45, soc: 70, dev: 25 },
  },
  {
    id: "github",
    code: "GH-FND",
    track: "core",
    yearLabel: "2025",
    order: 3,
    dataIndex: 3,
    axes: { ai: 25, cti: 25, net: 25, soc: 35, dev: 96 },
  },
  {
    id: "caiso",
    code: "CAISO",
    track: "ai",
    yearLabel: "2026",
    order: 0,
    dataIndex: 4,
    axes: { ai: 96, cti: 65, net: 35, soc: 72, dev: 62 },
  },
  {
    id: "cait",
    code: "CAIT",
    track: "ai",
    yearLabel: "2026",
    order: 1,
    dataIndex: 5,
    axes: { ai: 94, cti: 90, net: 30, soc: 78, dev: 45 },
  },
  {
    id: "catp",
    code: "CATP",
    track: "ai",
    yearLabel: "2026",
    order: 2,
    dataIndex: 6,
    axes: { ai: 92, cti: 75, net: 30, soc: 68, dev: 58 },
  },
]

function extractCredentialId(url?: string): string | null {
  if (!url) return null
  return url.split("/").filter(Boolean).pop() ?? null
}

function polarPoint(cx: number, cy: number, r: number, angleRad: number) {
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  }
}

/**
 * Dual-view synchronized Certifications visualization:
 * 1) Interactive Security Radar (5-axis polygon) + Constellation orbital nodes
 * 2) Circuit / Metro Chrono-Track (2025 Core Security → 2026 AI Security)
 * Both views drive the exact same selected credential state & inline proof bar.
 */
export function CertificationsSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [selectedId, setSelectedId] = useState<string>("caiso")
  const isAll = selectedId === "all"

  const activeMeta = useMemo(
    () => CERT_META.find((m) => m.id === selectedId) ?? null,
    [selectedId]
  )
  const activeCert = activeMeta ? certificationsHighlight[activeMeta.dataIndex] : null
  const activeCredId = activeCert ? extractCredentialId(activeCert.verify) : null

  const aggregateAxes = useMemo<Record<AxisKey, number>>(() => {
    const out = { ai: 0, cti: 0, net: 0, soc: 0, dev: 0 }
    for (const key of Object.keys(out) as AxisKey[]) {
      out[key] = Math.max(...CERT_META.map((m) => m.axes[key]))
    }
    return out
  }, [])

  const displayAxes = activeMeta ? activeMeta.axes : aggregateAxes

  const cx = 240
  const cy = 195
  const radarR = 98
  const orbitRx = 186
  const orbitRy = 148

  const axisAngles = AXES.map((_, i) => -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length)

  const polygonPoints = (values: Record<AxisKey, number>) =>
    AXES.map((a, i) => {
      const p = polarPoint(cx, cy, (values[a.key] / 100) * radarR, axisAngles[i])
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
    }).join(" ")

  const orbitalNodes = useMemo(
    () =>
      CERT_META.map((meta, i) => {
        const angle = -Math.PI / 2 + (i * 2 * Math.PI) / CERT_META.length + 0.12
        return {
          meta,
          cert: certificationsHighlight[meta.dataIndex],
          x: cx + orbitRx * Math.cos(angle),
          y: cy + orbitRy * Math.sin(angle),
        }
      }),
    []
  )

  const coreTrack = CERT_META.filter((m) => m.track === "core")
  const aiTrack = CERT_META.filter((m) => m.track === "ai")

  return (
    <section
      ref={ref}
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="container mx-auto max-w-6xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="certifications-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="certifications" />
            </h2>
            <button
              type="button"
              onClick={() => setSelectedId("all")}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] transition-colors ${
                isAll
                  ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                  : "border-emerald-500/25 bg-black/60 text-gray-400 hover:text-emerald-200 hover:border-emerald-400/50"
              }`}
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Combined Coverage</span>
            </button>
          </div>
        </div>

        {/* PART 1: Interactive Security Radar + Constellation Nodes */}
        <div className="scroll-reveal delay-1 grid lg:grid-cols-[1.08fr_0.92fr] gap-5 items-stretch mb-5">
          <div className="rounded-xl border border-emerald-500/20 bg-slate-950/80 backdrop-blur-md p-3 sm:p-4 flex items-center justify-center">
            <svg
              viewBox="0 0 480 390"
              className="w-full max-w-[490px] h-auto select-none"
              role="img"
              aria-label="Interactive 5-axis security competency radar and certification constellation"
            >
              {/* Subtle orbital ring */}
              <ellipse
                cx={cx}
                cy={cy}
                rx={orbitRx}
                ry={orbitRy}
                fill="none"
                stroke="rgba(16,185,129,0.14)"
                strokeDasharray="3 5"
              />

              {/* Concentric pentagon grid rings */}
              {[0.25, 0.5, 0.75, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={axisAngles
                    .map((ang) => {
                      const p = polarPoint(cx, cy, radarR * scale, ang)
                      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`
                    })
                    .join(" ")}
                  fill="none"
                  stroke="rgba(16,185,129,0.16)"
                  strokeWidth="1"
                />
              ))}

              {/* Axis spokes + labels */}
              {AXES.map((axis, i) => {
                const end = polarPoint(cx, cy, radarR, axisAngles[i])
                const lbl = polarPoint(cx, cy, radarR + 22, axisAngles[i])
                return (
                  <g key={axis.key}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={end.x}
                      y2={end.y}
                      stroke="rgba(34,211,238,0.18)"
                      strokeWidth="1"
                    />
                    <text
                      x={lbl.x}
                      y={lbl.y + 3}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#94a3b8"
                      className="uppercase tracking-wider"
                    >
                      {axis.label}
                    </text>
                  </g>
                )
              })}

              {/* Combined ghost baseline polygon */}
              <polygon
                points={polygonPoints(aggregateAxes)}
                fill="rgba(16,185,129,0.06)"
                stroke="rgba(16,185,129,0.28)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />

              {/* Hairline links from orbital credential nodes to radar center */}
              {orbitalNodes.map(({ meta, x, y }) => {
                const active = isAll || meta.id === selectedId
                return (
                  <line
                    key={`edge-${meta.id}`}
                    x1={cx}
                    y1={cy}
                    x2={x}
                    y2={y}
                    stroke={
                      active
                        ? meta.track === "ai"
                          ? "rgba(34,211,238,0.58)"
                          : "rgba(52,211,153,0.55)"
                        : "rgba(71,85,105,0.25)"
                    }
                    strokeWidth={meta.id === selectedId ? 1.8 : 1}
                    style={{ transition: "stroke 240ms ease, stroke-width 240ms ease" }}
                  />
                )
              })}

              {/* Morphing Active Competency Radar Polygon */}
              <polygon
                points={polygonPoints(displayAxes)}
                fill={
                  activeMeta?.track === "ai"
                    ? "rgba(34,211,238,0.22)"
                    : "rgba(16,185,129,0.22)"
                }
                stroke={activeMeta?.track === "ai" ? "#22d3ee" : "#34d399"}
                strokeWidth="2"
                style={{ transition: "all 340ms cubic-bezier(0.22, 1, 0.36, 1)" }}
              />

              {/* Vertex dots on active polygon */}
              {AXES.map((axis, i) => {
                const p = polarPoint(cx, cy, (displayAxes[axis.key] / 100) * radarR, axisAngles[i])
                return (
                  <circle
                    key={`dot-${axis.key}`}
                    cx={p.x}
                    cy={p.y}
                    r="3.2"
                    fill={activeMeta?.track === "ai" ? "#67e8f9" : "#6ee7b7"}
                    style={{ transition: "cx 340ms cubic-bezier(0.22, 1, 0.36, 1), cy 340ms cubic-bezier(0.22, 1, 0.36, 1)" }}
                  />
                )
              })}

              {/* Interactive Orbital Constellation Nodes */}
              {orbitalNodes.map(({ meta, x, y }) => {
                const selected = meta.id === selectedId
                const isAi = meta.track === "ai"
                return (
                  <g
                    key={meta.id}
                    transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${meta.code}`}
                    onMouseEnter={() => setSelectedId(meta.id)}
                    onFocus={() => setSelectedId(meta.id)}
                    onClick={() => setSelectedId(meta.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSelectedId(meta.id)
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      r={selected ? 21 : 17}
                      fill={selected ? (isAi ? "rgba(8,51,68,0.96)" : "rgba(6,78,59,0.96)") : "rgba(2,6,23,0.92)"}
                      stroke={selected ? (isAi ? "#22d3ee" : "#34d399") : isAi ? "rgba(34,211,238,0.4)" : "rgba(16,185,129,0.35)"}
                      strokeWidth={selected ? 2 : 1.1}
                    />
                    <text
                      textAnchor="middle"
                      dy="3"
                      fontSize={meta.code.length > 6 ? "8" : "9"}
                      fontWeight="700"
                      fill={selected ? "#f8fafc" : isAi ? "#67e8f9" : "#6ee7b7"}
                    >
                      {meta.code}
                    </text>
                  </g>
                )
              })}
            </svg>
          </div>

          {/* Synchronized Proof / Scope Card */}
          <div className="rounded-xl border border-cyan-400/25 bg-slate-950/85 backdrop-blur-md p-5 sm:p-6 flex flex-col justify-between">
            {activeCert && activeMeta ? (
              <>
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <span
                      className={`px-2 py-0.5 rounded border font-bold uppercase tracking-wider ${
                        activeMeta.track === "ai"
                          ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                          : "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                      }`}
                    >
                      {activeMeta.track === "ai" ? "AI Security Track" : "Core Security Track"} · {activeMeta.code}
                    </span>
                    <span className="text-gray-400">{activeCert.issuer} · {activeCert.date}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    {activeCert.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed">
                    {activeCert.description}
                  </p>

                  {/* Mini domain bars synchronized with radar */}
                  <div className="pt-2 space-y-2">
                    {AXES.map((a) => (
                      <div key={a.key} className="grid grid-cols-[96px_1fr_32px] gap-2 items-center text-[10px]">
                        <span className="text-gray-400">{a.label}</span>
                        <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              activeMeta.track === "ai" ? "bg-cyan-400" : "bg-emerald-400"
                            }`}
                            style={{ width: `${activeMeta.axes[a.key]}%` }}
                          />
                        </div>
                        <span className="text-gray-500 text-right tabular-nums">{activeMeta.axes[a.key]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-emerald-500/15 flex flex-wrap items-center justify-between gap-3">
                  {activeCredId ? (
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="truncate max-w-[180px]">ID: {activeCredId}</span>
                    </span>
                  ) : (
                    <span className="text-[10px] text-gray-500">Issued {activeCert.date}</span>
                  )}

                  {activeCert.verify && (
                    <a
                      href={activeCert.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/55 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors"
                    >
                      Verify credential
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col justify-between h-full gap-4">
                <div className="space-y-3">
                  <span className="inline-block px-2 py-0.5 rounded border border-emerald-400/45 bg-emerald-500/10 text-[10px] text-emerald-300 uppercase tracking-wider font-bold">
                    Combined Footprint
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    7 Credentials Across Core &amp; AI Security
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-300 leading-relaxed">
                    Peak domain envelope across all completed certifications and verified tabletop assessments from CISA, Cisco, arcX, GitHub, and CISO Network Academy. Click any constellation node or metro station below to inspect an individual credential.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="rounded-lg border border-emerald-500/20 bg-black/50 p-3">
                    <div className="text-2xl font-black text-emerald-300">4</div>
                    <div className="text-[10px] text-gray-400 uppercase mt-0.5">Core Track · 2025</div>
                  </div>
                  <div className="rounded-lg border border-cyan-500/20 bg-black/50 p-3">
                    <div className="text-2xl font-black text-cyan-300">3</div>
                    <div className="text-[10px] text-gray-400 uppercase mt-0.5">AI Track · 2026</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* PART 2: Circuit / Metro Chrono-Track (2025 → 2026) */}
        <div className="scroll-reveal delay-2 rounded-xl border border-emerald-500/20 bg-slate-950/75 backdrop-blur-md p-4 sm:p-5 space-y-5">
          {/* Track A: 2025 Core Security */}
          <div className="grid md:grid-cols-[150px_1fr] gap-3 items-center">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" aria-hidden="true" />
              <span className="text-emerald-300 font-bold">2025 · Core</span>
            </div>
            <div className="relative flex items-center justify-between gap-2 py-2 -mx-1 px-1 overflow-x-auto">
              <span aria-hidden="true" className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-emerald-500/35 via-emerald-400/75 to-emerald-500/35" />
              {coreTrack.map((m) => {
                const selected = m.id === selectedId
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className="relative z-10 flex flex-col items-center gap-1.5 min-w-[68px] sm:min-w-[78px] group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 rounded px-1"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                        selected
                          ? "bg-emerald-300 border-white scale-125 shadow-[0_0_12px_#34d399]"
                          : "bg-slate-950 border-emerald-400 group-hover:bg-emerald-500/40"
                      }`}
                    />
                    <span className={`text-[10px] font-bold whitespace-nowrap ${selected ? "text-emerald-200" : "text-gray-400 group-hover:text-emerald-300"}`}>
                      {m.code}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Track B: 2026 AI Security */}
          <div className="grid md:grid-cols-[150px_1fr] gap-3 items-center pt-4 border-t border-emerald-500/15">
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" aria-hidden="true" />
              <span className="text-cyan-300 font-bold">2026 · AI Sec</span>
            </div>
            <div className="relative flex items-center justify-between gap-2 py-2 -mx-1 px-1 overflow-x-auto">
              <span aria-hidden="true" className="absolute left-3 right-3 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-cyan-500/35 via-cyan-400/80 to-cyan-500/35" />
              {aiTrack.map((m) => {
                const selected = m.id === selectedId
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className="relative z-10 flex flex-col items-center gap-1.5 min-w-[68px] sm:min-w-[78px] group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded px-1"
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                        selected
                          ? "bg-cyan-300 border-white scale-125 shadow-[0_0_12px_#22d3ee]"
                          : "bg-slate-950 border-cyan-400 group-hover:bg-cyan-500/40"
                      }`}
                    />
                    <span className={`text-[10px] font-bold whitespace-nowrap ${selected ? "text-cyan-200" : "text-gray-400 group-hover:text-cyan-300"}`}>
                      {m.code}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Minimal foundational footnote */}
        {certificationsOther.length > 0 && (
          <div className="scroll-reveal delay-2 mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-gray-400 px-1">
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">Foundational:</span>
            {certificationsOther.map((c) => (
              <span key={c.title}>
                {c.title} <span className="text-gray-600">({c.issuer})</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
