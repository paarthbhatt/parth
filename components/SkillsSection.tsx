"use client"

import { CipherText } from "./CipherText"
import { useScrollReveal } from "../hooks/useScrollReveal"

const SKILL_GROUPS = [
  {
    label: "Network Security",
    items: "TCP/IP & Networking · Traffic & Packet Analysis · Wireshark · Nmap · Firewall Screening · Cisco Packet Tracer · ICS Security Basics",
  },
  {
    label: "Cybersecurity",
    items: "Web Pentesting · AppSec · Vulnerability Assessment · Threat Intelligence · Incident Response · SOC Operations · OSINT · Exploit PoCs · Cloud Security · OWASP Top 10 · Burp Suite · Metasploit · Kali Linux",
  },
  {
    label: "AI & Agentic",
    items: "AI & LLM Security · Agentic Systems & Tool Orchestration · MCP Runtime Security · Prompt-Injection & Jailbreak Defense · Adversarial Evaluation (garak) · Multi-Agent Scanning · OWASP LLM Top 10 · Local ONNX Inference · DevSecOps",
  },
  {
    label: "Stack",
    items: "Python · TypeScript · FastAPI · Linux · Docker · Kubernetes · Redis · PostgreSQL · SQLite · GitHub Actions CI · DSA",
  },
]

export function SkillsSection() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="scroll-reveal font-mono">
          <h2 id="skills-heading" className="text-lg sm:text-xl font-bold text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="skills" />
          </h2>

          <div className="divide-y divide-emerald-500/15">
            {SKILL_GROUPS.map((g) => (
              <div
                key={g.label}
                className="grid sm:grid-cols-[140px_1fr] gap-1.5 sm:gap-6 py-3.5 items-baseline"
              >
                <span className="text-[11px] text-cyan-400/90 uppercase tracking-wider font-semibold">
                  {g.label}
                </span>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{g.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
