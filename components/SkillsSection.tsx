"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, X } from "lucide-react"
import { CipherText } from "./CipherText"
import { useScrollReveal } from "../hooks/useScrollReveal"

type ProofLink = { label: string; kind: string; url: string }

const PROJECTS: Record<string, ProofLink> = {
  entropy: {
    label: "Entropy Firewall",
    kind: "LLM Proxy",
    url: "https://github.com/paarthbhatt/entropy-firewall",
  },
  agentyc: {
    label: "Agentyc / Agent Sentinel",
    kind: "MCP Control Plane",
    url: "https://github.com/paarthbhatt/Agentyc",
  },
  epimetheus: {
    label: "Epimetheus Red",
    kind: "AI Assessment Platform",
    url: "https://epimetheus-red.vercel.app",
  },
  tracker: {
    label: "Agent Incident Tracker",
    kind: "Public Registry",
    url: "https://paarthbhatt.github.io/agent-incident-tracker/",
  },
  guardiant: {
    label: "Guardiant Security",
    kind: "AI-Code Scanner",
    url: "https://github.com/paarthbhatt/Guardiant",
  },
  atreides: {
    label: "Atreides Framework",
    kind: "Agent Architecture",
    url: "https://github.com/paarthbhatt/Atreides",
  },
  mcpscanner: {
    label: "cisco-ai-defense/mcp-scanner#412",
    kind: "Merged OSS PR",
    url: "https://github.com/cisco-ai-defense/mcp-scanner/pull/412",
  },
  secretvault: {
    label: "SecretVault",
    kind: "Secrets Mgmt",
    url: "https://github.com/paarthbhatt/SecretVault",
  },
  whois: {
    label: "WHOIS Lookup CLI",
    kind: "Threat Intel CLI",
    url: "https://github.com/paarthbhatt/Whois-Lookup-Terminal-Tool",
  },
  drdo: {
    label: "DRDO (SAG) Internship",
    kind: "Web Pentesting",
    url: "#experience",
  },
}

type SkillItem = { name: string; refs: Array<keyof typeof PROJECTS> }

const SKILL_GROUPS: Array<{ label: string; items: SkillItem[] }> = [
  {
    label: "Network Security",
    items: [
      { name: "TCP/IP & Networking", refs: ["drdo", "whois"] },
      { name: "Traffic & Packet Analysis", refs: ["drdo"] },
      { name: "Wireshark", refs: ["drdo"] },
      { name: "Nmap", refs: ["drdo"] },
      { name: "Firewall Screening", refs: ["entropy"] },
      { name: "Cisco Packet Tracer", refs: [] },
      { name: "ICS Security Basics", refs: [] },
    ],
  },
  {
    label: "Cybersecurity",
    items: [
      { name: "Web Pentesting", refs: ["drdo", "epimetheus"] },
      { name: "AppSec", refs: ["drdo", "guardiant", "secretvault"] },
      { name: "Vulnerability Assessment", refs: ["drdo", "epimetheus", "guardiant"] },
      { name: "Threat Intelligence", refs: ["tracker", "whois"] },
      { name: "Incident Response", refs: ["agentyc", "tracker"] },
      { name: "OSINT", refs: ["whois", "tracker"] },
      { name: "Exploit PoCs", refs: ["drdo", "epimetheus"] },
      { name: "OWASP Top 10", refs: ["drdo", "entropy"] },
      { name: "Burp Suite", refs: ["drdo"] },
      { name: "Metasploit", refs: ["drdo"] },
      { name: "Kali Linux", refs: ["drdo"] },
    ],
  },
  {
    label: "AI & Agentic",
    items: [
      { name: "AI & LLM Security", refs: ["entropy", "epimetheus", "agentyc"] },
      { name: "Agentic Systems", refs: ["agentyc", "atreides", "epimetheus"] },
      { name: "MCP Runtime Security", refs: ["agentyc", "atreides", "mcpscanner"] },
      { name: "Prompt-Injection Defense", refs: ["entropy", "tracker"] },
      { name: "Adversarial Eval (garak)", refs: ["entropy"] },
      { name: "Multi-Agent Scanning", refs: ["guardiant", "epimetheus"] },
      { name: "OWASP LLM Top 10", refs: ["entropy", "agentyc", "epimetheus"] },
      { name: "Local ONNX Inference", refs: ["entropy"] },
      { name: "DevSecOps", refs: ["entropy", "guardiant", "mcpscanner"] },
    ],
  },
  {
    label: "Stack",
    items: [
      { name: "Python", refs: ["entropy", "agentyc", "epimetheus", "whois", "tracker"] },
      { name: "TypeScript", refs: ["guardiant", "atreides"] },
      { name: "FastAPI", refs: ["epimetheus"] },
      { name: "Linux", refs: ["drdo", "entropy"] },
      { name: "Docker", refs: ["entropy", "agentyc"] },
      { name: "Kubernetes", refs: ["entropy"] },
      { name: "Redis", refs: ["entropy"] },
      { name: "PostgreSQL", refs: ["entropy"] },
      { name: "SQLite", refs: ["epimetheus"] },
      { name: "GitHub Actions CI", refs: ["entropy", "guardiant", "mcpscanner"] },
    ],
  },
]

export function SkillsSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [selectedSkill, setSelectedSkill] = useState<string>("AI & LLM Security")

  const allSkills = useMemo(() => SKILL_GROUPS.flatMap((g) => g.items), [])
  const activeSkill = allSkills.find((s) => s.name === selectedSkill) ?? null
  const matchingProof = activeSkill ? activeSkill.refs.map((k) => PROJECTS[k]).filter(Boolean) : []

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-5xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="skills-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="skills" />
            </h2>
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">
              click any skill to cross-filter proof
            </span>
          </div>

          <div className="divide-y divide-emerald-500/15">
            {SKILL_GROUPS.map((g) => (
              <div
                key={g.label}
                className="grid sm:grid-cols-[148px_1fr] gap-2.5 sm:gap-6 py-3.5 items-start"
              >
                <span className="text-[11px] text-cyan-400/90 uppercase tracking-wider font-semibold pt-1">
                  {g.label}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {g.items.map((skill) => {
                    const isActive = skill.name === selectedSkill
                    const hasProof = skill.refs.length > 0
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(isActive ? "" : skill.name)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 ${
                          isActive
                            ? "border-cyan-400 bg-cyan-500/20 text-cyan-100 shadow-[0_0_12px_rgba(34,211,238,0.22)]"
                            : hasProof
                              ? "border-emerald-500/25 bg-black/50 text-gray-200 hover:border-emerald-400/60 hover:text-emerald-200"
                              : "border-slate-700/70 bg-black/30 text-gray-400 hover:border-slate-500"
                        }`}
                      >
                        <span>{skill.name}</span>
                        {hasProof && (
                          <span
                            className={`text-[9px] tabular-nums ${
                              isActive ? "text-cyan-200" : "text-emerald-400/80"
                            }`}
                          >
                            {skill.refs.length}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Live Cross-Filtered Project Proof Bar */}
          {activeSkill && (
            <div className="mt-5 rounded-xl border border-cyan-400/30 bg-slate-950/85 backdrop-blur-md p-4">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-xs">
                  <span className="text-gray-400">Proof for </span>
                  <span className="text-cyan-300 font-bold">{activeSkill.name}</span>
                  <span className="text-gray-600 ml-2">
                    ({matchingProof.length} linked {matchingProof.length === 1 ? "item" : "items"})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill("")}
                  aria-label="Clear selected skill filter"
                  className="p-1 text-gray-500 hover:text-cyan-300 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {matchingProof.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {matchingProof.map((p) => {
                    const isHash = p.url.startsWith("#")
                    return (
                      <a
                        key={p.label}
                        href={p.url}
                        target={isHash ? undefined : "_blank"}
                        rel={isHash ? undefined : "noopener noreferrer"}
                        className="flex items-center justify-between gap-2 rounded-lg border border-emerald-500/20 bg-black/60 px-3 py-2.5 hover:border-cyan-400/60 transition-colors group"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-gray-100 group-hover:text-cyan-200 truncate">
                            {p.label}
                          </div>
                          <div className="text-[10px] text-emerald-400/80 mt-0.5">{p.kind}</div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-500 group-hover:text-cyan-300 shrink-0" aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              ) : (
                <p className="text-xs text-gray-400">
                  Validated through coursework &amp; lab credentials (Cisco / CISA / TryHackMe) — no public standalone repository linked yet.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
