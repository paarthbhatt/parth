"use client"

import { useState } from "react"
import { ArrowUpRight, ShieldCheck, ShieldAlert, CircleDashed } from "lucide-react"
import { CipherText } from "./CipherText"
import { useScrollReveal } from "../hooks/useScrollReveal"

type CoverageStatus = "covered" | "partial" | "roadmap"

type OwaspItem = {
  id: string
  short: string
  title: string
  status: CoverageStatus
  controls: Array<{ name: string; url: string }>
  detail: string
  gap: string
}

/**
 * Mapped against the official OWASP Top 10 for LLM Applications (2025 / v2.0).
 * Candid status tags keep engineering credibility high — gaps are flagged plainly.
 */
const OWASP_LLM_2025: OwaspItem[] = [
  {
    id: "LLM01",
    short: "Prompt Injection",
    title: "LLM01:2025 — Prompt Injection",
    status: "covered",
    controls: [
      { name: "Entropy Firewall", url: "https://github.com/paarthbhatt/entropy-firewall" },
      { name: "HackTheAgent Write-up", url: "https://medium.com/@paarthbhatt37/i-broke-into-an-ai-employees-brain-here-s-what-it-told-me-9d3973785638" },
    ],
    detail:
      "24 OWASP-aligned regex rules, recursive decoding (URL/HTML/Base64/hex/ROT13/homoglyphs), indirect-injection checks, and INT8 DeBERTa ONNX classification (91.7% recall on held-out garak).",
    gap: "1/35 benign control still false-positives on pretrained DeBERTa; multi-turn AgentDojo evals are next.",
  },
  {
    id: "LLM02",
    short: "Info Disclosure",
    title: "LLM02:2025 — Sensitive Information Disclosure",
    status: "covered",
    controls: [
      { name: "Entropy Firewall", url: "https://github.com/paarthbhatt/entropy-firewall" },
      { name: "SecretVault", url: "https://github.com/paarthbhatt/SecretVault" },
    ],
    detail:
      "Output DLP redaction filter strips PII and secrets before responses leave the proxy; SecretVault explores encrypted key storage and access boundaries.",
    gap: "Redaction targets structured PII/secret patterns rather than arbitrary semantic confidentiality.",
  },
  {
    id: "LLM03",
    short: "Supply Chain",
    title: "LLM03:2025 — Supply Chain",
    status: "partial",
    controls: [
      { name: "mcp-scanner#412", url: "https://github.com/cisco-ai-defense/mcp-scanner/pull/412" },
      { name: "Guardiant Security", url: "https://github.com/paarthbhatt/Guardiant" },
    ],
    detail:
      "Merged upstream fix in cisco-ai-defense/mcp-scanner normalizing prompt and resource names across report views; Guardiant scans AI-generated code patterns.",
    gap: "Automated model-weight signing and full SBOM verification pipelines are not yet implemented.",
  },
  {
    id: "LLM04",
    short: "Data Poisoning",
    title: "LLM04:2025 — Data and Model Poisoning",
    status: "partial",
    controls: [
      { name: "Agent Incident Tracker", url: "https://paarthbhatt.github.io/agent-incident-tracker/" },
      { name: "CAIT Credential", url: "https://cisonetwork.com/verify/cait/e7832d56-4b94-40f6-ba32-e655ac3b7069" },
    ],
    detail:
      "Documented real poisoning & adversarial incidents in the public registry and completed timed tabletop assessment covering model poisoning forensics (CAIT).",
    gap: "No automated training-dataset integrity or backdoor scanner shipped yet.",
  },
  {
    id: "LLM05",
    short: "Output Handling",
    title: "LLM05:2025 — Improper Output Handling",
    status: "partial",
    controls: [
      { name: "Entropy Firewall", url: "https://github.com/paarthbhatt/entropy-firewall" },
      { name: "Agentyc", url: "https://github.com/paarthbhatt/Agentyc" },
    ],
    detail:
      "Output DLP checks plus pre-execution policy gating at /enforce/action stop unsafe outputs from flowing straight into agent tool executions.",
    gap: "Downstream DOM/SQL/shell sink escaping remains the host application's responsibility.",
  },
  {
    id: "LLM06",
    short: "Excessive Agency",
    title: "LLM06:2025 — Excessive Agency",
    status: "covered",
    controls: [
      { name: "Agentyc / Agent Sentinel", url: "https://github.com/paarthbhatt/Agentyc" },
      { name: "Atreides Framework", url: "https://github.com/paarthbhatt/Atreides" },
    ],
    detail:
      "MCP proxy routes tool calls through /enforce/action evaluating intent, identity, tool, memory, policy, and risk with per-agent HMAC keys and tenant isolation.",
    gap: "Prototype control plane — only traffic traversing the proxy is gated; not yet independently audited.",
  },
  {
    id: "LLM07",
    short: "Prompt Leakage",
    title: "LLM07:2025 — System Prompt Leakage",
    status: "partial",
    controls: [
      { name: "Entropy Firewall", url: "https://github.com/paarthbhatt/entropy-firewall" },
    ],
    detail:
      "Rule categories flag explicit prompt-extraction and instruction-override attempts before reaching the upstream model.",
    gap: "Gradual multi-turn or heavily paraphrased system-prompt extraction still requires eval expansion.",
  },
  {
    id: "LLM08",
    short: "Vector / RAG",
    title: "LLM08:2025 — Vector and Embedding Weaknesses",
    status: "roadmap",
    controls: [
      { name: "Epimetheus Red", url: "https://github.com/paarthbhatt/epimetheus-red" },
    ],
    detail:
      "Tracked on the roadmap for Epimetheus Red evaluation modules targeting RAG retrieval isolation and indirect poisoning across chunked documents.",
    gap: "Not yet shipped — intentionally flagged as roadmap rather than overclaimed.",
  },
  {
    id: "LLM09",
    short: "Misinformation",
    title: "LLM09:2025 — Misinformation",
    status: "partial",
    controls: [
      { name: "Epimetheus Red", url: "https://github.com/paarthbhatt/epimetheus-red" },
    ],
    detail:
      "Fail-closed evidence tiers require LLM adjudication + same-target reproduction + persisted attestation before marking any finding confirmed or publishing a report.",
    gap: "Scoped to security-finding accuracy; general open-domain factuality checking is out of scope.",
  },
  {
    id: "LLM10",
    short: "Unbounded Use",
    title: "LLM10:2025 — Unbounded Consumption",
    status: "covered",
    controls: [
      { name: "Entropy Firewall", url: "https://github.com/paarthbhatt/entropy-firewall" },
    ],
    detail:
      "Redis rate limiting, structural input gating, and short-circuiting ONNX when regex rules block cut mean latency 5.8× (241 ms → 41.8 ms, p50 9.95 ms on CPU).",
    gap: "Token-budget enforcement per upstream model cost tier is planned for future releases.",
  },
]

const STATUS_STYLE: Record<CoverageStatus, { cell: string; dot: string; label: string; badge: string }> = {
  covered: {
    cell: "border-emerald-500/35 bg-emerald-500/[0.08] hover:border-emerald-400 text-emerald-200",
    dot: "bg-emerald-400 shadow-[0_0_6px_#34d399]",
    label: "COVERED",
    badge: "border-emerald-400/50 bg-emerald-500/15 text-emerald-300",
  },
  partial: {
    cell: "border-cyan-500/30 bg-cyan-500/[0.06] hover:border-cyan-400 text-cyan-200",
    dot: "bg-cyan-400 shadow-[0_0_6px_#22d3ee]",
    label: "PARTIAL",
    badge: "border-cyan-400/50 bg-cyan-500/15 text-cyan-300",
  },
  roadmap: {
    cell: "border-slate-700/80 bg-slate-950/60 hover:border-slate-500 text-gray-400",
    dot: "bg-slate-500",
    label: "ROADMAP",
    badge: "border-slate-600 bg-slate-900 text-gray-400",
  },
}

export function OwaspMatrixSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [selectedId, setSelectedId] = useState("LLM01")
  const active = OWASP_LLM_2025.find((item) => item.id === selectedId) ?? OWASP_LLM_2025[0]
  const style = STATUS_STYLE[active.status]

  const coveredCount = OWASP_LLM_2025.filter((i) => i.status === "covered").length
  const partialCount = OWASP_LLM_2025.filter((i) => i.status === "partial").length
  const roadmapCount = OWASP_LLM_2025.filter((i) => i.status === "roadmap").length

  return (
    <section
      ref={ref}
      id="owasp"
      aria-labelledby="owasp-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="owasp-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="owasp-llm" />
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-[10px]">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                {coveredCount} covered
              </span>
              <span className="inline-flex items-center gap-1.5 text-cyan-300">
                <span className="w-2 h-2 rounded-full bg-cyan-400" aria-hidden="true" />
                {partialCount} partial
              </span>
              <span className="inline-flex items-center gap-1.5 text-gray-400">
                <span className="w-2 h-2 rounded-full bg-slate-500" aria-hidden="true" />
                {roadmapCount} roadmap
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-4 max-w-2xl">
            Honest mapping of shipped controls against the official <span className="text-gray-200">OWASP Top 10 for LLM Applications (2025 / v2.0)</span>. Select any cell to inspect implementation and known gaps.
          </p>

          {/* 10-Cell Matrix */}
          <div
            role="tablist"
            aria-label="OWASP LLM Top 10 2025 matrix"
            className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4"
          >
            {OWASP_LLM_2025.map((item) => {
              const s = STATUS_STYLE[item.status]
              const isSelected = item.id === selectedId
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left rounded-xl border p-3 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${s.cell} ${
                    isSelected ? "ring-1 ring-cyan-400/70 scale-[1.02] shadow-[0_0_20px_rgba(34,211,238,0.14)]" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold tracking-wider">{item.id}</span>
                    <span className={`w-2 h-2 rounded-full shrink-0 ${s.dot}`} aria-hidden="true" />
                  </div>
                  <div className="text-[11px] font-semibold text-gray-100 leading-snug">
                    {item.short}
                  </div>
                </button>
              )
            })}
          </div>

          {/* Defense Inspector Panel */}
          <div
            role="tabpanel"
            aria-label={active.title}
            className="rounded-xl border border-emerald-500/25 bg-slate-950/85 backdrop-blur-md p-4 sm:p-5 grid md:grid-cols-[1.4fr_0.9fr] gap-5 items-start"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                {active.status === "covered" ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                ) : active.status === "partial" ? (
                  <ShieldAlert className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                ) : (
                  <CircleDashed className="w-4 h-4 text-gray-400 shrink-0" aria-hidden="true" />
                )}
                <h3 className="text-sm sm:text-base font-bold text-white">{active.title}</h3>
                <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold tracking-wider ${style.badge}`}>
                  {style.label}
                </span>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed">{active.detail}</p>

              <p className="text-[11px] text-amber-300/85 border-l-2 border-amber-400/50 pl-3 leading-relaxed">
                <span className="text-amber-400 font-semibold">Gap: </span>
                {active.gap}
              </p>
            </div>

            <div className="md:border-l md:border-emerald-500/15 md:pl-5 space-y-2">
              <div className="text-[10px] uppercase tracking-wider text-gray-500">
                Linked Evidence
              </div>
              <div className="flex flex-col gap-2">
                {active.controls.map((c) => (
                  <a
                    key={c.name}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-black/60 px-3 py-2 text-xs text-emerald-200 hover:border-cyan-400/60 hover:text-cyan-200 transition-colors"
                  >
                    <span className="truncate">{c.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
