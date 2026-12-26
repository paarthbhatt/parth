"use client"

import dynamic from "next/dynamic"
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { NameDisplay } from "./NameDisplay"
import { achievementsData } from "../lib/data"
import { WORLD_PROGRESS } from "./worldProgress"
import { shouldReduceMotion } from "../hooks/usePrefersReducedMotion"

/* The 3D flight is client-only and code-split: visitors who skip the world
   (or return for a second look) never download the WebGL bundle. */
const ScrollWorldScene = dynamic(
  () => import("./ScrollWorldScene").then((m) => m.ScrollWorldScene),
  { ssr: false }
)

/* ───────────────────────────────────────────────
   World definition — one scene per portfolio stop.
   ─────────────────────────────────────────────── */

type WorldScene = {
  id: string
  name: string
  sys: string
  status: string
  label: string
}

const SCENES: WorldScene[] = [
  { id: "boot", name: "ORIGIN", sys: "SYS.BOOT", status: "IDENTITY CONFIRMED", label: "Identity" },
  { id: "experience", name: "SUBROUTINE", sys: "OPS.HISTORY", status: "TIMELINE LOADED", label: "Experience" },
  { id: "projects", name: "ARSENAL", sys: "BUILD.DECK", status: "6 BUILDS SELECTED", label: "Projects" },
  { id: "writeups", name: "SIGNALS", sys: "INTEL.FEED", status: "3 REPORTS INDEXED", label: "Write-ups" },
  { id: "skills", name: "STACK", sys: "CAP.MATRIX", status: "CORE STACK MAPPED", label: "Skills" },
  { id: "certifications", name: "VAULT", sys: "CRED.STORE", status: "7 PRIMARY CREDENTIALS", label: "Credentials" },
  { id: "achievements", name: "WINS", sys: "WIN.LOG", status: "4 COMPETITION WINS", label: "Wins" },
  { id: "contact", name: "UPLINK", sys: "COMMS.OPEN", status: "CHANNEL READY", label: "Contact" },
]

/** Same gating as the 3D scene — kept local so the bundle stays split. */
function isStaticMode(): boolean {
  if (typeof window === "undefined") return true
  if (shouldReduceMotion()) return true
  if (window.matchMedia("(any-hover: none), (max-width: 767px)").matches) return true
  return false
}

/** Cheap probe — false on machines with GPU acceleration disabled. */
function webglAvailable(): boolean {
  try {
    const c = document.createElement("canvas")
    return !!(c.getContext("webgl2") || c.getContext("webgl"))
  } catch {
    return false
  }
}

/** If the WebGL context dies mid-session, swap to the CSS sky instead of crashing. */
class Scene3DBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(err: unknown) {
    console.warn("[scroll-world] 3D scene unavailable, using CSS sky:", err)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** HUD chip — the chrome shared by every scene panel. */
function SceneHud({ scene }: { scene: WorldScene }) {
  return (
    <div className="sw-hud">
      <span className="sw-hud-dot" aria-hidden="true" />
      <span className="sw-hud-sys">{scene.sys}</span>
      <span className="sw-hud-sep" aria-hidden="true">{"//"}</span>
      <span className="sw-hud-name">{scene.name}</span>
      <span className="sw-hud-status">{scene.status}</span>
    </div>
  )
}

/** Large cyan side numeral with a label column underneath. */
function SceneGiant({ scene, index }: { scene: WorldScene; index: number }) {
  return (
    <div className="sw-giant" aria-hidden="true">
      <span className="sw-giant-num">{String(index + 1).padStart(2, "0")}</span>
      <span className="sw-giant-label">{scene.label}</span>
    </div>
  )
}

/* ── Scene panels (HTML layer floating over the 3D flight) ── */

function BootScene({ onSkip }: { onSkip?: (targetId?: string) => void }) {
  return (
    <div className="sw-panel sw-boot">
      <SceneHud scene={SCENES[0]} />
      <h1 className="sw-boot-name">
        <NameDisplay glitch={false} />
      </h1>
      <p className="sw-boot-role">SECURITY ENGINEER × AI SYSTEMS BUILDER</p>
      <p className="sw-boot-sub">
        Former DRDO (SAG) intern · AI security tooling · 4× Hackathon Winner · Top 6% TryHackMe
      </p>
      {onSkip && (
        <button type="button" className="sw-cta sw-boot-skip" onClick={() => onSkip()}>
          [VIEW_PORTFOLIO ↓]
        </button>
      )}
      <p className="sw-boot-hint">or scroll to fly ↓</p>
    </div>
  )
}

function ExperienceScene() {
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[1]} />
      <SceneGiant scene={SCENES[1]} index={1} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">OPS.HISTORY · 01</p>
        <h2 className="sw-card-title">Cyber Security Intern — DRDO (SAG)</h2>
        <p className="sw-card-when">Jun 2026 – Jul 2026 · Ministry of Defence, Govt. of India</p>
        <p className="sw-card-body">
          Whitebox &amp; blackbox web-app penetration testing for SAG division — vulnerabilities
          found, PoC exploits executed.
        </p>
      </div>
      <div className="sw-row">
        <div className="sw-chip">
          <span className="sw-chip-key">Cisco × NIIT</span>
          <span className="sw-chip-val">Cybersecurity &amp; AI Intern · 2025</span>
        </div>
        <div className="sw-chip">
          <span className="sw-chip-key">LaunchED Global</span>
          <span className="sw-chip-val">Web Developer Intern · 2025</span>
        </div>
        <div className="sw-chip">
          <span className="sw-chip-key">TEDxNIITUniversity</span>
          <span className="sw-chip-val">Technical Team · 2024–25</span>
        </div>
      </div>
      <p className="sw-link-hint">
        full timeline in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function ProjectsScene() {
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[2]} />
      <SceneGiant scene={SCENES[2]} index={2} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">BUILD.DECK · FLAGSHIP</p>
        <h2 className="sw-card-title">Entropy Firewall</h2>
        <p className="sw-card-when">LLM Security Firewall</p>
        <p className="sw-card-body">
          Open-source firewall for prompt injection, indirect injection, PII leakage, jailbreaks,
          and unsafe model output.
        </p>
        <a
          className="sw-cta"
          href="https://github.com/paarthbhatt/entropy-firewall"
          target="_blank"
          rel="noopener noreferrer"
        >
          [OPEN_REPOSITORY]
        </a>
      </div>
      <div className="sw-row">
        {[
          ["Agentyc / Agent Sentinel", "Agent Runtime Security"],
          ["Guardiant Security", "AppSec & Threat Intelligence"],
          ["Atreides Framework", "AI Agent Architecture"],
          ["Epimetheus Red", "AI Security Testing Platform"],
          ["Agent Incident Tracker", "Public Incident Registry"],
        ].map(([title, tag]) => (
          <div key={title} className="sw-chip">
            <span className="sw-chip-key">{title}</span>
            <span className="sw-chip-val">{tag}</span>
          </div>
        ))}
      </div>
      <p className="sw-link-hint">
        six selected builds in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function WriteupsScene() {
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[3]} />
      <SceneGiant scene={SCENES[3]} index={3} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">INTEL.FEED · RESEARCH</p>
        <h2 className="sw-card-title">AI Agent Exploitation — HackTheAgent</h2>
        <p className="sw-card-body">
          Broke into a hackable AI ticketing agent — secrets, refunds and the internet behind one
          polite prompt. Every exploit traced back to trusting unverified input.
        </p>
        <a
          className="sw-cta"
          href="https://medium.com/@paarthbhatt37/i-broke-into-an-ai-employees-brain-here-s-what-it-told-me-9d3973785638"
          target="_blank"
          rel="noopener noreferrer"
        >
          [READ_WRITEUP]
        </a>
      </div>
      <div className="sw-row">
        <div className="sw-chip">
          <span className="sw-chip-key">John the Ripper</span>
          <span className="sw-chip-val">THM Hash-Cracking Walkthrough</span>
        </div>
        <div className="sw-chip">
          <span className="sw-chip-key">&quot;The Game&quot; CTF</span>
          <span className="sw-chip-val">Godot Reverse Engineering</span>
        </div>
      </div>
      <p className="sw-link-hint">
        full intel feed in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function SkillsScene() {
  const core = [
    "Network Security",
    "Web App Security",
    "Threat Intelligence",
    "Incident Response",
    "Vulnerability Mgmt",
    "LLM & AI Security",
    "Agentic & MCP Systems",
    "Cloud & DevSecOps",
  ]
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[4]} />
      <SceneGiant scene={SCENES[4]} index={4} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">CAP.MATRIX · CORE</p>
        <h2 className="sw-card-title">Offense informs defense.</h2>
        <p className="sw-card-body">
          Eight core security capabilities across offensive testing, defensive operations,
          and AI-safety engineering in one loop.
        </p>
      </div>
      <div className="sw-tagwrap">
        {core.map((s) => (
          <span key={s} className="sw-tag">
            {s}
          </span>
        ))}
      </div>
      <p className="sw-link-hint">
        full stack in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function CertificationsScene() {
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[5]} />
      <SceneGiant scene={SCENES[5]} index={5} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">CRED.STORE · CREDENTIALS</p>
        <h2 className="sw-card-title">Security &amp; AI credentials.</h2>
        <p className="sw-card-body">
          CISA ICS coursework, Cisco Junior Analyst, arcX Threat Intel, GitHub Foundations, and the
          CISO Network tabletop AI-security assessments.
        </p>
      </div>
      <div className="sw-tagwrap">
        {[
          "CISA ICS Security (×3)",
          "Cisco Junior Analyst",
          "arcX Threat Intel Analyst",
          "GitHub Foundations",
          "CAISO · CAIT · CATP",
        ].map((c) => (
          <span key={c} className="sw-tag">
            {c}
          </span>
        ))}
      </div>
      <p className="sw-link-hint">
        every credential in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function AchievementsScene() {
  return (
    <div className="sw-panel">
      <SceneHud scene={SCENES[6]} />
      <SceneGiant scene={SCENES[6]} index={6} />
      <div className="sw-card">
        <p className="sw-card-eyebrow">WIN.LOG · COMPETITIONS</p>
        <h2 className="sw-card-title">{achievementsData.length} competition wins.</h2>
        <p className="sw-card-body">
          GDG Cloud HackFest 2.0 (Feb 2026) — 2nd place, $850. CodeNest winner. siNUsoid V8 &amp; V9
          wins.
        </p>
      </div>
      <div className="sw-row">
        {achievementsData.slice(0, 3).map((t) => (
          <div key={t.title} className="sw-chip">
            <span className="sw-chip-key">{t.title}</span>
            <span className="sw-chip-val">{t.issuer}</span>
          </div>
        ))}
      </div>
      <p className="sw-link-hint">
        full trophy log in the terminal below <span aria-hidden="true">↓</span>
      </p>
    </div>
  )
}

function ContactScene({
  onSkip,
  onJump,
}: {
  onSkip?: (targetId?: string) => void
  onJump?: (idx: number) => void
}) {
  // Exact 3D anchor XZ layout projected into an interactive topology map
  const mapNodes = [
    { idx: 0, label: "ORIGIN", x: 118, y: 204, color: "#10b981" },
    { idx: 1, label: "EXPERIENCE", x: 208, y: 178, color: "#06b6d4" },
    { idx: 2, label: "PROJECTS", x: 46, y: 152, color: "#3b82f6" },
    { idx: 3, label: "WRITE-UPS", x: 212, y: 126, color: "#22d3ee" },
    { idx: 4, label: "SKILLS", x: 54, y: 100, color: "#10b981" },
    { idx: 5, label: "CERTS", x: 212, y: 74, color: "#06b6d4" },
    { idx: 6, label: "WINS", x: 50, y: 48, color: "#eab308" },
    { idx: 7, label: "UPLINK", x: 132, y: 20, color: "#10b981" },
  ]
  const pathD = mapNodes.map((n, i) => `${i === 0 ? "M" : "L"} ${n.x} ${n.y}`).join(" ")

  return (
    <div className="sw-panel sw-panel-uplink">
      <div className="sw-uplink-grid">
        <div>
          <SceneHud scene={SCENES[7]} />
          <div className="sw-card sw-card-final mt-3">
            <p className="sw-card-eyebrow">COMMS.OPEN · UPLINK</p>
            <h2 className="sw-card-title">Channel open.</h2>
            <p className="sw-card-body">
              New Delhi · open to security engineering and AI systems roles. Click any node on the
              flight map to fly back, or exit into the full dossier.
            </p>
            <div className="sw-cta-row">
              <button type="button" className="sw-cta" onClick={() => onSkip?.("contact")}>
                [OPEN_UPLINK]
              </button>
              <button type="button" className="sw-cta sw-cta-ghost" onClick={() => onSkip?.()}>
                [ENTER_HERO ↓]
              </button>
              <a className="sw-cta sw-cta-ghost" href="/Parth_Resume.pdf" target="_blank" rel="noopener noreferrer">
                [RÉSUMÉ]
              </a>
            </div>
          </div>
        </div>

        {/* Interactive 8-station topology map mirroring actual 3D anchor coordinates */}
        <div className="sw-map-card" role="region" aria-label="Flight topology map">
          <div className="sw-map-head">
            <span>FLIGHT.MAP</span>
            <span className="text-cyan-300/80">8/8 ONLINE</span>
          </div>
          <svg viewBox="0 0 268 222" className="w-full max-h-[260px] h-auto" role="img" aria-label="Visited 3D stations map">
            <path d={pathD} fill="none" stroke="rgba(6,182,212,0.42)" strokeWidth="1.5" strokeDasharray="4 4" />
            {mapNodes.map((n) => (
              <g
                key={n.label}
                className="sw-map-node"
                role="button"
                tabIndex={0}
                aria-label={`Jump to ${n.label}`}
                onClick={() => onJump?.(n.idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault()
                    onJump?.(n.idx)
                  }
                }}
              >
                <circle cx={n.x} cy={n.y} r="9" fill={`${n.color}22`} stroke={n.color} strokeWidth="1" />
                <circle cx={n.x} cy={n.y} r="3.5" fill={n.color} />
                <text
                  x={n.x < 126 ? n.x + 14 : n.x - 14}
                  y={n.y + 3}
                  textAnchor={n.x < 126 ? "start" : "end"}
                  className="sw-map-label"
                >
                  {String(n.idx + 1).padStart(2, "0")} {n.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
      <SceneGiant scene={SCENES[7]} index={7} />
    </div>
  )
}

const PANELS: Array<(props: { onSkip?: (targetId?: string) => void; onJump?: (idx: number) => void }) => ReactNode> = [
  BootScene,
  ExperienceScene,
  ProjectsScene,
  WriteupsScene,
  SkillsScene,
  CertificationsScene,
  AchievementsScene,
  ContactScene,
]

/* ───────────────────────────────────────────────
   ScrollWorld — pinned 3D flight + STICKY panels.
   Each scene is a full-viewport segment whose inner
   block is position: sticky, top: 0 — so the text
   holds dead-center while you scroll through it.
   Lenis smooths the whole page into one flow and a
   light wheel-snap settles on the nearest scene.
   ─────────────────────────────────────────────── */

type LenisLike = {
  raf: (t: number) => void
  destroy: () => void
  scrollTo: (target: number | HTMLElement, opts?: { offset?: number; duration?: number }) => void
}

export function ScrollWorld({ onEnterTerminal }: { onEnterTerminal: (targetId?: string) => void }) {
  const wrapRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const progressFillRef = useRef<HTMLDivElement | null>(null)
  const railFillRef = useRef<HTMLDivElement | null>(null)
  const lenisRef = useRef<LenisLike | null>(null)
  const [active, setActive] = useState(0)
  const [offstage, setOffstage] = useState(false)
  const offstageRef = useRef(false)
  const scenesLen = SCENES.length

  const jumpToScene = useCallback(
    (idx: number) => {
      const wrap = wrapRef.current
      if (!wrap) return
      const clamped = Math.max(0, Math.min(scenesLen - 1, idx))
      const segs = wrap.querySelectorAll<HTMLElement>(".sw-seg")
      const seg = segs[clamped]
      const target = seg
        ? wrap.offsetTop + seg.offsetTop + Math.max(0, (seg.offsetHeight - window.innerHeight) * 0.45)
        : wrap.offsetTop + (clamped / scenesLen) * Math.max(0, wrap.getBoundingClientRect().height - window.innerHeight)
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { duration: 1.05 })
      } else {
        window.scrollTo({ top: target, behavior: "smooth" })
      }
    },
    [scenesLen]
  )

  /* Skip / revisit: sessionStorage flag — SKIP lands at the terminal now
     and on every later visit this session. */
  const [skipWorld, setSkipWorld] = useState(false)
  const [staticMode, setStaticMode] = useState(true)
  const [use3D, setUse3D] = useState(false)
  useEffect(() => {
    setStaticMode(isStaticMode())
    setUse3D(!isStaticMode() && webglAvailable())
  }, [])

  const enterTerminal = useCallback(
    (targetId?: string) => {
      try {
        sessionStorage.setItem("sw_seen", "1")
      } catch {
        /* ignore */
      }
      onEnterTerminal(targetId)
    },
    [onEnterTerminal]
  )

  /* Keyboard flight shortcuts: ESC exits, ↑/↓ or j/k hop stations, 1-8 fly direct. */
  useEffect(() => {
    if (skipWorld || staticMode) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
      if (e.key === "Escape") {
        enterTerminal()
        return
      }
      if (e.key === "ArrowDown" || e.key.toLowerCase() === "j") {
        e.preventDefault()
        jumpToScene(active + 1)
        return
      }
      if (e.key === "ArrowUp" || e.key.toLowerCase() === "k") {
        e.preventDefault()
        jumpToScene(active - 1)
        return
      }
      if (/^[1-8]$/.test(e.key)) {
        e.preventDefault()
        jumpToScene(parseInt(e.key, 10) - 1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [skipWorld, staticMode, enterTerminal, jumpToScene, active])

  /* Once the world scrolls out of view (terminal territory), pause the
     flight loop and drop the fixed HUD layers. */
  useEffect(() => {
    if (skipWorld) return
    const wrap = wrapRef.current
    if (!wrap) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true
        offstageRef.current = !visible
        setOffstage(!visible)
      },
      { threshold: 0 }
    )
    io.observe(wrap)
    return () => io.disconnect()
  }, [skipWorld])

  /* Lenis smooth scrolling — one buttery, inertial flow across the whole page.
     Also routes in-page anchor links through lenis.scrollTo so jumps are
     animated consistently. Disabled for static mode (touch / reduced-motion
     keep native behavior). */
  useEffect(() => {
    if (skipWorld || staticMode) return
    let cancelled = false
    let raf = 0
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey) return
      const target = e.target as HTMLElement | null
      const a = target?.closest?.('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute("href") || ""
      if (href === "#") return
      const el = document.getElementById(href.slice(1))
      if (!el) return
      e.preventDefault()
      if (lenisRef.current) {
        lenisRef.current.scrollTo(el, { offset: -64, duration: 1.2 })
      } else {
        el.scrollIntoView({ behavior: "smooth" })
      }
      history.replaceState(null, "", href)
    }
    document.addEventListener("click", onDocClick)
    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return
        const lenis: LenisLike = new Lenis({
          duration: 0.78,
          easing: (t: number) => 1 - Math.pow(1 - t, 3),
          wheelMultiplier: 1.15,
          touchMultiplier: 1.4,
        })
        lenisRef.current = lenis
        document.documentElement.classList.add("lenis-on")
        const loop = (time: number) => {
          lenisRef.current?.raf(time)
          raf = requestAnimationFrame(loop)
        }
        raf = requestAnimationFrame(loop)
      })
      .catch(() => {
        /* lenis failed to load — native scrolling still works */
      })
    return () => {
      cancelled = true
      document.removeEventListener("click", onDocClick)
      cancelAnimationFrame(raf)
      lenisRef.current?.destroy()
      lenisRef.current = null
      document.documentElement.classList.remove("lenis-on")
    }
  }, [skipWorld, staticMode])

  /* Scroll + velocity + parallax driver: pure inertial scrub with zero fighting wheel-snap. */
  useEffect(() => {
    if (skipWorld) return
    const wrap = wrapRef.current
    if (!wrap) return

    WORLD_PROGRESS.p = 0
    WORLD_PROGRESS.vel = 0
    WORLD_PROGRESS.mx = 0
    WORLD_PROGRESS.my = 0

    const n = scenesLen
    let prevP = 0
    let prevTime = performance.now()
    let decayRaf = 0
    let scrollRaf = 0

    const wakeDecay = () => {
      if (decayRaf) return
      const step = () => {
        WORLD_PROGRESS.vel *= 0.85
        if (Math.abs(WORLD_PROGRESS.vel) < 0.001) {
          WORLD_PROGRESS.vel = 0
          decayRaf = 0
          return
        }
        decayRaf = requestAnimationFrame(step)
      }
      decayRaf = requestAnimationFrame(step)
    }

    const update = () => {
      scrollRaf = 0
      if (offstageRef.current) return
      const rect = wrap.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      const now = performance.now()
      const dt = Math.max(0.008, (now - prevTime) / 1000)
      const instantVel = (p - prevP) / dt
      // Smooth signed velocity for dynamic FOV warp & streak tunnel
      WORLD_PROGRESS.vel = WORLD_PROGRESS.vel * 0.45 + instantVel * 0.55
      prevP = p
      prevTime = now
      wakeDecay()

      WORLD_PROGRESS.p = p
      const pct = `${p * 100}%`
      if (progressFillRef.current) progressFillRef.current.style.width = pct
      if (railFillRef.current) railFillRef.current.style.width = pct

      const segH = rect.height / Math.max(1, n)
      const scrolled = Math.max(0, -rect.top)
      // Continuous scroll-out crossfade as user scrolls past the final UPLINK station into Hero
      if (stageRef.current) {
        const exitStart = Math.max(0, rect.height - window.innerHeight * 0.92)
        const fadeOut =
          scrolled > exitStart
            ? Math.max(0, 1 - (scrolled - exitStart) / Math.max(1, window.innerHeight * 0.65))
            : 1
        stageRef.current.style.opacity = fadeOut.toFixed(3)
      }
      // Switch active panel once its sticky segment is entering top viewport
      const a = Math.min(n - 1, Math.max(0, Math.floor((scrolled + window.innerHeight * 0.25) / Math.max(1, segH))))
      setActive(a)
    }

    const onPointerMove = (e: PointerEvent) => {
      WORLD_PROGRESS.mx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1
      WORLD_PROGRESS.my = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1
    }

    const onScroll = () => {
      if (!scrollRaf) scrollRaf = requestAnimationFrame(update)
    }
    update()

    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      window.removeEventListener("pointermove", onPointerMove)
      if (decayRaf) cancelAnimationFrame(decayRaf)
      if (scrollRaf) cancelAnimationFrame(scrollRaf)
      WORLD_PROGRESS.vel = 0
      WORLD_PROGRESS.mx = 0
      WORLD_PROGRESS.my = 0
    }
  }, [skipWorld, scenesLen])

  const currentScene = SCENES[skipWorld ? 0 : active]

  /* Revisit / skip: compact hand-off card with a static hero diorama. */
  if (skipWorld) {
    return (
      <div className="sw-static" id="scroll-world">
        <div className="sw-static-card">
          <div className="sw-static-stage" aria-hidden="true">
            <Scene3DBoundary fallback={<div className="sw-sky-fallback" />}>
              <ScrollWorldScene skip />
            </Scene3DBoundary>
          </div>
          <div className="sw-static-inner">
            <p className="sw-static-sys">{"// SCROLL WORLD cached — skipped"}</p>
            <h2 className="sw-static-title">Terminal session resumed</h2>
            <p className="sw-static-sub">
              The flight replays on a fresh session. The full dossier is right below.
            </p>
            <div className="sw-cta-row">
              <a className="sw-cta" href="#main-terminal">
                [RESUME_SESSION ↓]
              </a>
              <button
                type="button"
                className="sw-cta sw-cta-ghost"
                onClick={() => {
                  try {
                    sessionStorage.removeItem("sw_seen")
                  } catch {
                    /* ignore */
                  }
                  window.scrollTo({ top: 0 })
                  setSkipWorld(false)
                }}
              >
                [REPLAY_WORLD]
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={wrapRef}
      className={`sw-wrap ${offstage ? "sw-offstage" : ""}`}
      id="scroll-world"
    >
      {/* Fixed 3D flight behind everything (CSS sky when WebGL is unavailable) */}
      <div ref={stageRef} className={`sw-stage ${offstage ? "sw-stage-paused" : ""}`} aria-hidden="true">
        {use3D ? (
          <Scene3DBoundary fallback={<div className="sw-sky-fallback" />}>
            <ScrollWorldScene skip={false} paused={offstage} />
          </Scene3DBoundary>
        ) : (
          <div className="sw-sky-fallback" />
        )}
        {/* Cinematic dressing: corner vignette + faint CRT scanlines over the flight */}
        <div className="sw-stage-vignette" />
        <div className="sw-stage-scanlines" />
      </div>

      {/* Minimal flight chrome — sleek laser progress bar flush beneath header */}
      <div className="sw-chrome">
        <div className="sw-progress" aria-hidden="true">
          <div ref={progressFillRef} className="sw-progress-fill" style={{ width: "0%" }} />
        </div>
      </div>

      {/* Scene track — each segment is 100vh; its sticky inner panel holds
          dead-center while the segment scrolls past. Fades are pure CSS,
          driven by the .sw-seg-active flag. */}
      <div className="sw-track" role="list">
        {SCENES.map((scene, index) => {
          const Panel = PANELS[index]
          return (
            <div
              key={scene.id}
              role="listitem"
              className={`sw-seg ${index === active ? "sw-seg-active" : ""}`}
              data-scene={scene.id}
              style={{ zIndex: index === active ? 2 : 1 }}
            >
              <div className="sw-seg-inner">
                <Panel
                  onSkip={index === 0 || index === SCENES.length - 1 ? enterTerminal : undefined}
                  onJump={index === SCENES.length - 1 ? jumpToScene : undefined}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Interactive bottom-center waypoint flight rail */}
      <nav className="sw-waypoint-rail" aria-label="3D flight stations">
        <div className="sw-waypoint-track" aria-hidden="true">
          <div ref={railFillRef} className="sw-waypoint-fill" style={{ width: "0%" }} />
        </div>
        {SCENES.map((scene, idx) => {
          const isCurrent = idx === active
          const isVisited = idx < active
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => jumpToScene(idx)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Jump to ${scene.label}`}
              className={`sw-waypoint-btn ${isCurrent ? "is-active" : isVisited ? "is-visited" : ""}`}
            >
              <span className="sw-waypoint-dot" aria-hidden="true" />
              <span className="sw-waypoint-tip">{scene.name}</span>
            </button>
          )
        })}
      </nav>

      {/* Floating position readout */}
      <div className="sw-float" aria-hidden="true">
        <span className="sw-float-num">
          {String(active + 1).padStart(2, "0")}/{SCENES.length}
        </span>
        <span className="sw-float-name">{currentScene.name}</span>
      </div>
    </div>
  )
}
