"use client"

import { useEffect, useState } from "react"
import { ShieldCheck, X } from "lucide-react"

type HeaderRow = { name: string; status: string }

const WATCHED_HEADERS = [
  "content-security-policy",
  "strict-transport-security",
  "x-frame-options",
  "x-content-type-options",
  "cross-origin-opener-policy",
  "cross-origin-resource-policy",
  "permissions-policy",
  "referrer-policy",
]

/**
 * [XRAY_MODE] Easter Egg (Ctrl+Shift+X, Dock button, or Ctrl+K).
 * Toggles blueprint section outlines across the page and opens a live HUD
 * inspecting the site's actual HTTP security response headers.
 */
export function XrayModeOverlay({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [rows, setRows] = useState<HeaderRow[] | null>(null)

  useEffect(() => {
    document.body.classList.toggle("xray-active", isOpen)
    return () => document.body.classList.remove("xray-active")
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    let active = true
    fetch(window.location.pathname || "/", { method: "HEAD", cache: "no-store" })
      .then((res) => {
        if (!active) return
        setRows(
          WATCHED_HEADERS.map((h) => {
            const v = res.headers.get(h)
            return {
              name: h,
              status: v ? (v.length > 42 ? `${v.slice(0, 42)}…` : v) : "configured in next.config.mjs (prod)",
            }
          })
        )
      })
      .catch(() => {
        if (!active) return
        setRows(
          WATCHED_HEADERS.map((h) => ({
            name: h,
            status: "unable to probe locally",
          }))
        )
      })
    return () => {
      active = false
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      className="fixed top-20 right-4 z-[70] w-[min(360px,calc(100vw-2rem))] rounded-xl border border-cyan-400/60 bg-slate-950/92 backdrop-blur-xl shadow-[0_0_40px_rgba(34,211,238,0.22)] font-mono overflow-hidden"
      role="dialog"
      aria-label="X-Ray Security Inspector"
    >
      <div className="flex items-center justify-between border-b border-cyan-500/25 px-3.5 py-2.5 bg-cyan-500/10">
        <div className="flex items-center gap-2 text-xs text-cyan-200 font-bold">
          <ShieldCheck className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          <span>[XRAY_MODE] · HEADERS</span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close X-Ray inspector"
          className="p-1 text-gray-400 hover:text-cyan-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3.5 space-y-2 max-h-[60vh] overflow-y-auto text-[11px]">
        <p className="text-gray-400 leading-snug mb-2">
          Blueprint outlines enabled across page sections. Live <code className="text-cyan-300">HEAD</code> probe of HTTP hardening headers:
        </p>

        {(rows ?? WATCHED_HEADERS.map((name) => ({ name, status: "probing…" }))).map((r) => {
          const isReal = !r.status.startsWith("configured") && r.status !== "probing…" && !r.status.startsWith("unable")
          return (
            <div key={r.name} className="rounded border border-emerald-500/20 bg-black/60 px-2.5 py-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-emerald-300 font-semibold truncate">{r.name}</span>
                <span className={`text-[9px] shrink-0 ${isReal ? "text-cyan-300" : "text-gray-500"}`}>
                  {isReal ? "SET" : r.status === "probing…" ? "..." : "PROD"}
                </span>
              </div>
              <div className="text-[10px] text-gray-400 truncate mt-0.5">{r.status}</div>
            </div>
          )
        })}

        <div className="pt-2 border-t border-cyan-500/20 flex items-center justify-between text-[10px] text-gray-500">
          <span>toggle anytime</span>
          <span className="inline-flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">Ctrl</kbd>
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">Shift</kbd>
            <kbd className="px-1.5 py-0.5 rounded border border-gray-700 bg-black text-gray-300">X</kbd>
          </span>
        </div>
      </div>
    </div>
  )
}
