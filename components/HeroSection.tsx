"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react"
import { ParticleDispersion } from "./ParticleDispersion"
import { GlslShaderSurface } from "./GlslShaderSurface"
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion"
import { NameDisplay } from "./NameDisplay"

const QUOTES = [
  "Step one: identify the target and its flaws. There are always flaws.",
  "A bug is never just a mistake. It represents something bigger. An error of thinking.",
  "People always make the best exploits.",
  "Money has become information, and information has become a weapon.",
  "Your digital shadow is already compromised.",
  "Technology offers us strength. Strength enables dominance, and dominance paves the way for abuse.",
  "Trust is just a vulnerability waiting for a polite prompt.",
  "Break it first so production doesn't have to.",
  "Prompt injection is just social engineering with better latency.",
  "Nothing moves faster than a 'temporary' API key committed on a Friday.",
  "Sanitizing input is cheaper than explaining stdout to Legal.",
  "Works on my laptop is not a security boundary.",
]

const PROOF_ITEMS = [
  { label: "Ex-DRDO (SAG)", href: "#experience", accent: "text-cyan-300" },
  { label: "91.7% garak recall", href: "#projects", accent: "text-emerald-300" },
  { label: "4× Hackathon Winner", href: "#achievements", accent: "text-emerald-300" },
  { label: "Top 6% THM", href: "#certifications", accent: "text-cyan-300" },
]

const QUICK_JUMPS = [
  { label: "#projects", href: "#projects" },
  { label: "#owasp", href: "#owasp" },
  { label: "#github", href: "#github" },
]

function formatIST(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date)
}

export function HeroSection({
  setIsPitchOpen,
  setIsContactOpen,
}: { setIsPitchOpen: (open: boolean) => void; setIsContactOpen: (open: boolean) => void }) {
  const [hovered, setHovered] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [hackFlash, setHackFlash] = useState(false)
  const [deepOpen, setDeepOpen] = useState(false)
  const [quoteIdx, setQuoteIdx] = useState(0)
  const [istTime, setIstTime] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const updateClock = () => setIstTime(formatIST(new Date()))
    updateClock()
    const id = window.setInterval(updateClock, 30000)
    return () => window.clearInterval(id)
  }, [])

  useEffect(() => {
    if (prefersReducedMotion) return
    const id = window.setInterval(() => {
      setQuoteIdx((i) => (i + 1) % QUOTES.length)
    }, 5000)
    return () => window.clearInterval(id)
  }, [prefersReducedMotion])

  const triggerHack = () => {
    if (hackFlash) return
    setHackFlash(true)
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      const target = document.getElementById("contact")
      if (target) {
        target.querySelectorAll(".scroll-reveal").forEach((el) => {
          el.classList.add("scroll-revealed")
        })
        const rect = target.getBoundingClientRect()
        const centerOffset = Math.max(96, (window.innerHeight - rect.height) * 0.36)
        const top = Math.max(0, rect.top + window.scrollY - centerOffset)
        window.scrollTo({ top, behavior: "smooth" })
        target.classList.remove("wd-contact-lock")
        window.requestAnimationFrame(() => target.classList.add("wd-contact-lock"))
        window.setTimeout(() => target.classList.remove("wd-contact-lock"), 1800)
      }
      window.setTimeout(() => {
        setHackFlash(false)
        setProfileOpen(false)
        setDeepOpen(false)
      }, 650)
    }, 320)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  // While hovering the portrait or while profiler is open:
  //   P = toggle profile card · Y = toggle deep profile · X = hack to Contact · Esc = close
  useEffect(() => {
    if (!hovered && !profileOpen) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const key = e.key.toLowerCase()
      if (key === "p") {
        e.preventDefault()
        setProfileOpen((open) => {
          if (open) setDeepOpen(false)
          return !open
        })
      } else if (key === "escape" && profileOpen) {
        setProfileOpen(false)
        setDeepOpen(false)
      } else if (key === "x" && (hovered || profileOpen)) {
        e.preventDefault()
        triggerHack()
      } else if (key === "y" && profileOpen) {
        e.preventDefault()
        setDeepOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })

  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex flex-col justify-center overflow-hidden bg-transparent px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-16 sm:pb-20">
      {/* 4. Whisper-subtle single-quad GLSL ambient backdrop with smooth bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-35 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
      >
        <GlslShaderSurface intensity={0.42} />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Positioning, hierarchical CTAs, proof strip, quick jumps, subtle quote */}
          <div className="lg:col-span-7 min-w-0 text-center lg:text-left order-2 lg:order-1">
            {/* 3. Live signal eyebrow (IST clock + clickable A+ CSP posture pill) */}
            <div className="hero-stagger-1 flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4 font-mono text-[11px]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm text-emerald-300/95">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] motion-safe:animate-pulse" aria-hidden="true" />
                <span>
                  Open to roles · New Delhi{istTime ? ` (${istTime} IST)` : ""}
                </span>
              </div>
              <a
                href="#posture"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-cyan-400/30 bg-slate-950/70 backdrop-blur-sm text-cyan-300/90 hover:border-cyan-400/70 hover:text-cyan-200 transition-colors"
                title="Jump to live HTTP security header self-audit"
              >
                <ShieldCheck className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                <span>CSP: nonce-active · A+</span>
              </a>
            </div>

            {/* Oversized Name */}
            <h1 className="hero-stagger-2 mb-3 leading-[0.98]">
              <NameDisplay
                glitch={false}
                className="!text-4xl sm:!text-6xl lg:!text-[4.5rem] xl:!text-[5.25rem] block"
              />
            </h1>

            {/* Positioning lines */}
            <p className="hero-stagger-3 font-mono text-lg sm:text-xl md:text-2xl text-gray-100 font-semibold leading-snug mb-2">
              Security Engineer &amp; AI Systems Builder
            </p>
            <p className="hero-stagger-4 font-mono text-sm sm:text-base text-cyan-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-6">
              Breaking and securing LLM agents, MCP runtimes, and web applications — turning offensive research into open-source defensive controls.
            </p>

            {/* 2. Clear CTA hierarchy: Primary / Secondary / Ghost */}
            <div className="hero-stagger-5 flex flex-wrap gap-3 justify-center lg:justify-start items-center mb-6 font-mono">
              <a
                href="/Parth_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400 bg-gradient-to-r from-emerald-500/25 to-cyan-500/20 px-5 py-2.5 text-xs sm:text-sm font-bold tracking-wide text-white shadow-[0_0_24px_rgba(16,185,129,0.22)] hover:from-emerald-500/35 hover:to-cyan-500/30 hover:shadow-[0_0_30px_rgba(34,211,238,0.28)] transition-all active:scale-[0.98]"
                aria-label="Open Resume PDF"
              >
                <span>RÉSUMÉ (PDF)</span>
                <ArrowUpRight className="w-4 h-4 text-emerald-300" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setIsContactOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/50 bg-slate-950/75 px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide text-cyan-200 hover:bg-cyan-500/15 hover:border-cyan-300 transition-colors active:scale-[0.98]"
                aria-label="Open Hire Me"
              >
                Hire Me
              </button>

              <button
                type="button"
                onClick={() => setIsPitchOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs sm:text-sm text-gray-400 hover:text-emerald-300 underline-offset-4 hover:underline transition-colors"
                aria-label="Open My Pitch"
              >
                My Pitch →
              </button>
            </div>

            {/* 1. Compact above-the-fold proof strip */}
            <div className="hero-stagger-5 flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4 font-mono text-[11px]">
              {PROOF_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-2.5 py-1 rounded-md border border-emerald-500/20 bg-slate-950/70 hover:border-cyan-400/50 transition-colors ${item.accent}`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* 5. Quick jump chips */}
            <div className="hero-stagger-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1 mb-5 font-mono text-[10px] text-gray-500">
              <span className="uppercase tracking-wider">Jump:</span>
              {QUICK_JUMPS.map((j) => (
                <a
                  key={j.href}
                  href={j.href}
                  className="text-gray-400 hover:text-cyan-300 transition-colors"
                >
                  {j.label}
                </a>
              ))}
            </div>

            {/* 7. Muted rotating personality quote placed beneath real proof */}
            <button
              type="button"
              onClick={() => setQuoteIdx((i) => (i + 1) % QUOTES.length)}
              aria-label="Next quote"
              className="hero-stagger-5 w-full pt-3.5 border-t border-emerald-500/15 max-w-xl mx-auto lg:mx-0 font-mono text-center lg:text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400 rounded"
            >
              <span
                key={quoteIdx}
                className="text-[11px] sm:text-xs text-gray-400/90 group-hover:text-cyan-200 transition-colors leading-relaxed"
              >
                <span className="text-cyan-400/70 mr-1" aria-hidden="true">&ldquo;</span>
                {QUOTES[quoteIdx]}
                <span className="text-cyan-400/70 ml-1" aria-hidden="true">&rdquo;</span>
              </span>
            </button>
          </div>

          {/* Right: 6. Tightened portrait frame — sharper face, cleaner ctOS reticle */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2">
            <div
              className="hero-stagger-1 wd-reticle relative group p-2"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={() => setHovered(true)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setHovered(false)
                }
              }}
            >
              <span aria-hidden="true" className="wd-corner wd-corner-tl" />
              <span aria-hidden="true" className="wd-corner wd-corner-tr" />
              <span aria-hidden="true" className="wd-corner wd-corner-bl" />
              <span aria-hidden="true" className="wd-corner wd-corner-br" />

              {/* Single subtle ring + toned-down static ambient glow for a sharper portrait */}
              <div className="avatar-outer-ring opacity-65" />
              <div
                aria-hidden="true"
                className="absolute -inset-2 bg-gradient-to-tr from-emerald-500/20 via-cyan-400/12 to-blue-500/15 rounded-full blur-xl opacity-60 group-hover:opacity-85 transition-opacity pointer-events-none"
              />
              <ParticleDispersion
                src="/parth-bhatt-portrait.webp"
                alt="Parth Bhatt"
                className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-[22rem] xl:h-[22rem]"
              />

              {/* Structured ctOS Profiler Card */}
              <div
                aria-hidden={!profileOpen && !hackFlash}
                className={`absolute left-1/2 -translate-x-1/2 bottom-1 z-30 w-[min(280px,calc(100vw-2.5rem))] sm:w-[296px] rounded-xl border bg-slate-950/95 backdrop-blur-lg p-3.5 font-mono text-left shadow-[0_18px_48px_rgba(0,0,0,0.82),0_0_28px_rgba(34,211,238,0.2)] transition-all duration-200 ${
                  profileOpen || hackFlash
                    ? "opacity-100 translate-y-0 scale-100 pointer-events-auto border-cyan-400/65"
                    : "opacity-0 translate-y-2 scale-[0.97] pointer-events-none border-cyan-400/20"
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-cyan-500/25 pb-2 mb-2.5">
                  <span className="text-[11px] font-bold tracking-wider text-white">
                    {deepOpen ? "DEEP // BHATT, PARTH" : "BHATT, PARTH"}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-emerald-300 border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                      {deepOpen ? "VERIFIED" : "EX-DRDO"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false)
                        setDeepOpen(false)
                      }}
                      aria-label="Close profiler"
                      className="px-1 text-gray-400 hover:text-cyan-200 text-xs leading-none"
                    >
                      ×
                    </button>
                  </div>
                </div>

                {!deepOpen ? (
                  <>
                    <p className="text-[11px] text-gray-300 leading-relaxed mb-2.5">
                      Treats &quot;ignore previous instructions&quot; as a personal challenge. Sleeps poorly, ships fast.
                    </p>

                    <div className="space-y-1.5 text-[10.5px] mb-3">
                      <div className="flex gap-2">
                        <span className="text-cyan-400 shrink-0 w-12">WINS</span>
                        <span className="text-gray-200">4× Hackathon · Top 6% THM</span>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-cyan-400 shrink-0 w-12">SKILLS</span>
                        <span className="text-gray-200">LLM Sec · MCP · AppSec · Py</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-1.5 text-[10.5px] text-gray-200 mb-3">
                    <p className="text-[10.5px] text-emerald-300 font-semibold leading-snug">
                      High-output builder. Pairs relentless work ethic with sharp systems intuition.
                    </p>
                    <p className="text-gray-300 leading-snug">
                      <span className="text-cyan-400">›</span> Hard &amp; smart execution — breaks assumptions first, engineers clean fixes fast with zero hand-holding.
                    </p>
                    <p className="text-gray-300 leading-snug">
                      <span className="text-cyan-400">›</span> Team &amp; leadership — calm collaborator under pressure; elevates peers and steps up when direction matters.
                    </p>
                    <p className="text-gray-300 leading-snug">
                      <span className="text-cyan-400">›</span> Mindset — candid about limits, allergic to fluff, wired for real 0 → 1 outcomes.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setDeepOpen((open) => !open)}
                    className="flex items-center justify-between px-2 py-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20 text-[10px] font-semibold transition-colors"
                  >
                    <span>{deepOpen ? "Summary" : "Deep"}</span>
                    <kbd className="px-1 py-0.5 rounded border border-emerald-400/60 bg-black/80 text-[9px] text-emerald-300">
                      Y
                    </kbd>
                  </button>

                  <button
                    type="button"
                    onClick={triggerHack}
                    className={`flex items-center justify-between px-2 py-1.5 rounded-md border text-[10px] font-semibold transition-colors ${
                      hackFlash
                        ? "border-emerald-400 bg-emerald-500/25 text-emerald-200"
                        : "border-cyan-400/50 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20"
                    }`}
                  >
                    <span>{hackFlash ? "Hacked →" : "Hack"}</span>
                    <kbd className="px-1 py-0.5 rounded border border-cyan-400/60 bg-black/80 text-[9px] text-cyan-300">
                      X
                    </kbd>
                  </button>
                </div>
              </div>
            </div>

            {/* Clean minimal toggle pill beneath portrait */}
            <button
              type="button"
              onClick={() => {
                setProfileOpen((open) => {
                  if (open) setDeepOpen(false)
                  return !open
                })
              }}
              className={`mt-2.5 inline-flex items-center gap-2 px-3 py-1 rounded-full border font-mono text-[10px] tracking-wider transition-all ${
                profileOpen
                  ? "border-cyan-400/70 bg-cyan-500/15 text-cyan-200"
                  : hovered
                    ? "border-cyan-400/55 bg-slate-950/90 text-cyan-300"
                    : "border-emerald-500/20 bg-slate-950/50 text-gray-400 hover:text-cyan-200 hover:border-cyan-400/45"
              }`}
            >
              <span>{profileOpen ? "CLOSE PROFILE" : "PROFILE"}</span>
              <kbd className="px-1.5 py-0.2 rounded border border-current/40 bg-black/60 text-[9px]">
                P
              </kbd>
            </button>
          </div>
        </div>
      </div>

      {/* 5. Minimal scroll cue hairline */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden sm:inline-flex absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 font-mono text-[9px] uppercase tracking-widest text-gray-500 hover:text-cyan-300 transition-colors"
      >
        <span>scroll</span>
        <span className="h-4 w-px bg-gradient-to-b from-emerald-400/70 to-transparent" aria-hidden="true" />
        <ArrowDown className="w-3 h-3 text-emerald-400/80 motion-safe:animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
