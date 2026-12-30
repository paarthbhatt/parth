"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Search, X, CornerDownLeft, Check } from "lucide-react"
import { contactInfo, socialLinks } from "../lib/data"

type CommandItem = {
  id: string
  label: string
  group: "Navigate" | "Actions" | "Links"
  hint?: string
  action: () => void
}

export function CommandPalette({
  isOpen,
  onClose,
  onToggleXray,
  onOpenContact,
  onOpenPitch,
}: {
  isOpen: boolean
  onClose: () => void
  onToggleXray?: () => void
  onOpenContact: () => void
  onOpenPitch: () => void
}) {
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo<CommandItem[]>(() => {
    const jump = (id: string) => () => {
      onClose()
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
    }
    const ext = (url: string) => () => {
      onClose()
      window.open(url, "_blank", "noopener,noreferrer")
    }
    return [
      { id: "about", label: "About / whoami", group: "Navigate", hint: "#about", action: jump("about") },
      { id: "experience", label: "Experience (DRDO SAG)", group: "Navigate", hint: "#experience", action: jump("experience") },
      { id: "projects", label: "Selected Projects (Bento)", group: "Navigate", hint: "#projects", action: jump("projects") },
      { id: "owasp", label: "OWASP LLM Top 10 (2025) Matrix", group: "Navigate", hint: "#owasp", action: jump("owasp") },
      { id: "github", label: "GitHub Stats & Contributions", group: "Navigate", hint: "#github", action: jump("github") },
      { id: "writeups", label: "Write-ups", group: "Navigate", hint: "#writeups", action: jump("writeups") },
      { id: "skills", label: "Skills", group: "Navigate", hint: "#skills", action: jump("skills") },
      { id: "achievements", label: "Achievements", group: "Navigate", hint: "#achievements", action: jump("achievements") },
      { id: "certifications", label: "Certifications (Radar + Track)", group: "Navigate", hint: "#certifications", action: jump("certifications") },
      { id: "posture", label: "Live Security Posture Self-Audit", group: "Navigate", hint: "#posture", action: jump("posture") },
      { id: "contact", label: "Contact Section", group: "Navigate", hint: "#contact", action: jump("contact") },
      ...(onToggleXray
        ? [
            {
              id: "xray",
              label: "Toggle X-Ray Security Header Inspector",
              group: "Actions" as const,
              hint: "Ctrl+Shift+X",
              action: () => {
                onClose()
                onToggleXray()
              },
            },
          ]
        : []),
      { id: "resume", label: "Open Resume (PDF)", group: "Actions", hint: "PDF", action: ext(contactInfo.resume) },
      {
        id: "copy-email",
        label: copied ? "Email Copied!" : `Copy Email (${contactInfo.email})`,
        group: "Actions",
        hint: "copy",
        action: () => {
          navigator.clipboard?.writeText(contactInfo.email).catch(() => {})
          setCopied(true)
          window.setTimeout(() => {
            setCopied(false)
            onClose()
          }, 600)
        },
      },
      {
        id: "pitch",
        label: "Open My Pitch",
        group: "Actions",
        action: () => {
          onClose()
          onOpenPitch()
        },
      },
      {
        id: "hire",
        label: "Open Hire Me / Contact Modal",
        group: "Actions",
        action: () => {
          onClose()
          onOpenContact()
        },
      },
      { id: "gh", label: "GitHub (@paarthbhatt)", group: "Links", action: ext(socialLinks.github) },
      { id: "tracker", label: "Agent Incident Tracker (Live)", group: "Links", action: ext("https://paarthbhatt.github.io/agent-incident-tracker/") },
      { id: "li", label: "LinkedIn", group: "Links", action: ext(socialLinks.linkedin) },
      { id: "thm", label: "TryHackMe", group: "Links", action: ext(socialLinks.tryhackme) },
      { id: "medium", label: "Medium Blog", group: "Links", action: ext(socialLinks.medium) },
    ]
  }, [onClose, onToggleXray, onOpenContact, onOpenPitch, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q) || (c.hint?.toLowerCase().includes(q) ?? false)
    )
  }, [commands, query])

  useEffect(() => {
    if (!isOpen) return
    setQuery("")
    setActive(0)
    const id = window.setTimeout(() => inputRef.current?.focus(), 20)
    return () => window.clearTimeout(id)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        onClose()
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0))
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === "Enter" && filtered[active]) {
        e.preventDefault()
        filtered[active].action()
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen, filtered, active, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center bg-black/75 backdrop-blur-sm px-4 pt-[14vh]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-lg rounded-lg border-2 border-emerald-500/40 bg-slate-950 shadow-[0_0_40px_rgba(16,185,129,0.28)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-emerald-500/20 px-3 py-2.5">
          <Search className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActive(0)
            }}
            placeholder="Jump to section, open resume, toggle X-Ray…"
            className="flex-1 bg-transparent font-mono text-sm text-emerald-100 placeholder:text-gray-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-gray-400 hover:text-emerald-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto py-1.5 font-mono text-xs">
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-gray-500">No commands match &ldquo;{query}&rdquo;</li>
          )}
          {filtered.map((cmd, idx) => (
            <li key={cmd.id}>
              <button
                type="button"
                onMouseEnter={() => setActive(idx)}
                onClick={cmd.action}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2 text-left transition-colors ${
                  idx === active ? "bg-emerald-500/15 text-emerald-300" : "text-gray-300 hover:bg-emerald-500/10"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  {cmd.id === "copy-email" && copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <span className="text-emerald-500 shrink-0">&gt;</span>
                  )}
                  <span className="truncate">{cmd.label}</span>
                </span>
                <span className="flex items-center gap-2 shrink-0 text-[10px] text-gray-500">
                  <span>{cmd.hint ?? cmd.group}</span>
                  {idx === active && <CornerDownLeft className="w-3 h-3 text-emerald-400" />}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <div className="border-t border-emerald-500/20 px-3 py-1.5 flex items-center justify-between font-mono text-[10px] text-gray-500">
          <span>↑↓ navigate · enter run · esc close</span>
          <span>ctrl+k / /</span>
        </div>
      </div>
    </div>
  )
}
