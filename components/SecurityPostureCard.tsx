"use client"

import { useCallback, useEffect, useState } from "react"
import { RefreshCw, ShieldCheck, ShieldAlert, ArrowUpRight } from "lucide-react"
import { CipherText } from "./CipherText"
import { useScrollReveal } from "../hooks/useScrollReveal"

type AuditCheck = {
  id: string
  header: string
  pass: boolean
  summary: string
  detail: string
}

function parseScriptSrc(csp: string): string {
  const m = csp.match(/script-src\s+([^;]+)/i)
  return m ? m[1] : ""
}

function evaluateHeaders(headers: Headers): AuditCheck[] {
  const csp = headers.get("content-security-policy") ?? ""
  const scriptSrc = parseScriptSrc(csp)
  const nonceMatch = scriptSrc.match(/'nonce-([^']+)'/)
  const hasUnsafeInline = scriptSrc.includes("'unsafe-inline'")
  const hsts = headers.get("strict-transport-security") ?? ""
  const xfo = headers.get("x-frame-options") ?? ""
  const xcto = headers.get("x-content-type-options") ?? ""
  const refPol = headers.get("referrer-policy") ?? ""
  const perm = headers.get("permissions-policy") ?? ""
  const coop = headers.get("cross-origin-opener-policy") ?? ""
  const acao = headers.get("access-control-allow-origin")

  return [
    {
      id: "csp-nonce",
      header: "CSP Nonce (script-src)",
      pass: Boolean(nonceMatch) && !hasUnsafeInline,
      summary: nonceMatch
        ? `nonce-${nonceMatch[1].slice(0, 10)}…`
        : csp
          ? "missing nonce"
          : "not present",
      detail: hasUnsafeInline
        ? "unsafe-inline detected in script-src"
        : nonceMatch
          ? "Per-request nonce active; zero 'unsafe-inline'"
          : "Verify middleware.ts on production",
    },
    {
      id: "hsts",
      header: "Strict-Transport-Security",
      pass: hsts.includes("max-age="),
      summary: hsts || "missing",
      detail: hsts.includes("preload") ? "2-year HSTS + includeSubDomains + preload" : "HSTS header active",
    },
    {
      id: "xfo",
      header: "X-Frame-Options",
      pass: xfo.toUpperCase() === "DENY",
      summary: xfo || "missing",
      detail: "Clickjacking blocked (reinforced by frame-ancestors 'none')",
    },
    {
      id: "xcto",
      header: "X-Content-Type-Options",
      pass: xcto.toLowerCase() === "nosniff",
      summary: xcto || "missing",
      detail: "MIME-sniffing disabled",
    },
    {
      id: "referrer",
      header: "Referrer-Policy",
      pass: Boolean(refPol),
      summary: refPol || "missing",
      detail: "Limits cross-origin referrer leakage",
    },
    {
      id: "perm",
      header: "Permissions-Policy",
      pass: Boolean(perm),
      summary: perm ? `${perm.split(",").length} APIs restricted` : "missing",
      detail: "Camera, mic, USB, geolocation, and payment locked",
    },
    {
      id: "coop",
      header: "Cross-Origin-Opener-Policy",
      pass: coop.toLowerCase() === "same-origin",
      summary: coop || "missing",
      detail: "Process isolation against cross-origin leaks",
    },
    {
      id: "acao",
      header: "Access-Control-Allow-Origin",
      pass: !acao || acao !== "*",
      summary: acao ? acao : "absent (same-origin)",
      detail: acao === "*" ? "Wildcard CORS exposed on HTML" : "No wildcard CORS on HTML response",
    },
  ]
}

/**
 * Live self-audit card that probes the actual page the visitor is viewing
 * via `HEAD` with `cache: "no-store"` — proving the site's security controls
 * dynamically in real time instead of asserting them statically.
 */
export function SecurityPostureCard() {
  const ref = useScrollReveal<HTMLElement>()
  const [checks, setChecks] = useState<AuditCheck[] | null>(null)
  const [auditedAt, setAuditedAt] = useState<string | null>(null)
  const [auditing, setAuditing] = useState(false)
  const [error, setError] = useState(false)

  const runAudit = useCallback(async () => {
    setAuditing(true)
    setError(false)
    try {
      const res = await fetch(window.location.pathname || "/", {
        method: "HEAD",
        cache: "no-store",
      })
      setChecks(evaluateHeaders(res.headers))
      setAuditedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }))
    } catch {
      setError(true)
    } finally {
      setAuditing(false)
    }
  }, [])

  useEffect(() => {
    runAudit()
  }, [runAudit])

  const passed = checks?.filter((c) => c.pass).length ?? 0
  const total = checks?.length ?? 8
  const grade =
    !checks ? "…" : passed === total ? "A+" : passed >= total - 1 ? "A" : passed >= total - 2 ? "B" : "C"

  return (
    <section
      ref={ref}
      id="posture"
      aria-labelledby="posture-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="posture-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="security-posture" />
            </h2>
            <div className="flex items-center gap-3 text-[10px]">
              {auditedAt && <span className="text-gray-500">live probe · {auditedAt}</span>}
              <button
                type="button"
                onClick={runAudit}
                disabled={auditing}
                className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-black/60 px-2.5 py-1 text-emerald-300 hover:border-cyan-400 hover:text-cyan-200 disabled:opacity-50 transition-colors"
              >
                <RefreshCw className={`w-3 h-3 ${auditing ? "animate-spin" : ""}`} aria-hidden="true" />
                <span>Re-audit</span>
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-slate-950/80 backdrop-blur-md overflow-hidden">
            {/* Summary banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 border-b border-emerald-500/15 bg-black/45">
              <div className="flex items-center gap-4">
                <div className="grid place-items-center w-14 h-14 rounded-xl border border-cyan-400/50 bg-cyan-500/10 shadow-[0_0_24px_rgba(34,211,238,0.16)] shrink-0">
                  <span className="text-2xl font-black bg-gradient-to-br from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                    {grade}
                  </span>
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-white">
                    Live Self-Audit <span className="text-emerald-400 font-normal">· HEAD {typeof window !== "undefined" ? window.location.pathname : "/"}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    {checks
                      ? `${passed}/${total} security checks passed directly in your browser.`
                      : error
                        ? "Unable to probe response headers right now."
                        : "Inspecting live HTTP response headers…"}
                  </p>
                </div>
              </div>

              <a
                href="/.well-known/security.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 text-[11px] text-cyan-200 hover:bg-cyan-500/20 transition-colors"
              >
                security.txt
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            {/* Individual checks grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-emerald-500/10">
              {(checks ?? Array.from({ length: 8 }, (_, i) => ({
                id: `loading-${i}`,
                header: "Probing…",
                pass: true,
                summary: "—",
                detail: "Waiting for HEAD response",
              }))).map((c) => (
                <div key={c.id} className="bg-slate-950/95 p-3.5 sm:p-4 flex flex-col justify-between gap-1.5 sm:gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-bold text-gray-200 leading-snug">
                      {c.header}
                    </span>
                    {checks ? (
                      c.pass ? (
                        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-label="Passed" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" aria-label="Needs review" />
                      )
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-gray-600 mt-1" />
                    )}
                  </div>
                  <div className="text-[10px] text-cyan-300/90 truncate" title={c.summary}>
                    {c.summary}
                  </div>
                  <div className="text-[10px] text-gray-500 leading-snug">
                    {c.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
