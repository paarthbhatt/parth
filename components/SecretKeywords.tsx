"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Watch Dogs 2–inspired silent keyboard Easter eggs:
 *  - Typing `nethack` outside an input toggles NetHack (X-Ray) Vision.
 *  - Typing `0xpb` triggers a subtle hacker-signature toast.
 */
export function SecretKeywords({ onToggleXray }: { onToggleXray: () => void }) {
  const [toast, setToast] = useState<string | null>(null)
  const bufRef = useRef("")
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    const show = (msg: string) => {
      setToast(msg)
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setToast(null), 2400)
    }

    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return

      bufRef.current = (bufRef.current + e.key.toLowerCase()).slice(-12)

      if (bufRef.current.endsWith("nethack")) {
        bufRef.current = ""
        onToggleXray()
        show("NETHACK // NICE RECON")
      } else if (bufRef.current.endsWith("0xpb")) {
        bufRef.current = ""
        show("0xPB // BREAK · DEFEND · SHIP")
      }
    }

    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [onToggleXray])

  if (!toast) return null

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 right-5 z-[85] rounded-lg border border-cyan-400/60 bg-slate-950/92 backdrop-blur-md px-3.5 py-2 font-mono text-[11px] tracking-wider text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.28)]"
    >
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2 align-middle" aria-hidden="true" />
      {toast}
    </div>
  )
}
