"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import dynamic from "next/dynamic"
import { Header } from "@/components/Header"
import { RadarDotGrid } from "@/components/RadarDotGrid"
import { CommandPalette } from "@/components/CommandPalette"
import { SectionRail } from "@/components/SectionRail"
import { MagneticDock } from "@/components/MagneticDock"
import { VelocityMarquee } from "@/components/VelocityMarquee"
import { XrayModeOverlay } from "@/components/XrayModeOverlay"
import { SecretKeywords } from "@/components/SecretKeywords"
import { LandscapeAssembly } from "@/components/LandscapeAssembly"
import { HeroSection } from "@/components/HeroSection"
import { AboutSection } from "@/components/AboutSection"
import { ProjectsSection } from "@/components/ProjectsSection"
import { WriteupsSection } from "@/components/WriteupsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { SkillsSection } from "@/components/SkillsSection"
import { CertificationsSection } from "@/components/CertificationsSection"
import { AchievementsSection } from "@/components/AchievementsSection"
import { ContactSection } from "@/components/ContactSection"
import { ContactModal } from "@/components/ContactModal"
import { PitchModal } from "@/components/PitchModal"

const ScrollWorld = dynamic(
  () => import("@/components/ScrollWorld").then((m) => m.ScrollWorld),
  { ssr: false }
)

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isPitchOpen, setIsPitchOpen] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [show3D, setShow3D] = useState(false)
  const [portalState, setPortalState] = useState<"idle" | "closing" | "opening">("idle")
  const [portalDir, setPortalDir] = useState<"to3d" | "toHero">("to3d")
  const [xrayOn, setXrayOn] = useState(false)
  const [isDark, setIsDark] = useState(true)
  const transitionTimerRef = useRef<number[]>([])

  useEffect(() => {
    const timers = transitionTimerRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  useEffect(() => {
    const updateTheme = () => {
      const hour = new Date().getHours()
      const isDarkMode = hour >= 18 || hour < 6
      setIsDark(isDarkMode)
      if (isDarkMode) {
        document.documentElement.classList.add("dark")
        document.body.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
        document.body.classList.remove("dark")
      }
    }
    updateTheme()
    const interval = setInterval(updateTheme, 60000)
    return () => {
      clearInterval(interval)
    }
  }, [])

  // Global Ctrl+K / Cmd+K (command palette), `/` shortcut, and Ctrl+Shift+X (X-Ray Mode).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setIsPaletteOpen((open) => !open)
        return
      }
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "x") {
        e.preventDefault()
        setXrayOn((open) => !open)
        return
      }
      if (e.key === "/" && !isPaletteOpen && !isContactOpen && !isPitchOpen) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return
        e.preventDefault()
        setIsPaletteOpen(true)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isPaletteOpen, isContactOpen, isPitchOpen])

  const runPortal = useCallback((dir: "to3d" | "toHero", swap: () => void) => {
    transitionTimerRef.current.forEach((id) => window.clearTimeout(id))
    transitionTimerRef.current = []

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReduced) {
      swap()
      return
    }

    setPortalDir(dir)
    // Phase 1: fast luminous warp-zoom out of the source space (no black blink)
    setPortalState("closing")
    const t1 = window.setTimeout(() => {
      swap()
      // Phase 2: iris shockwave settles cleanly onto destination space
      setPortalState("opening")
      const t2 = window.setTimeout(() => {
        setPortalState("idle")
      }, 480)
      transitionTimerRef.current.push(t2)
    }, 180)
    transitionTimerRef.current.push(t1)
  }, [])

  const enter3D = useCallback(() => {
    runPortal("to3d", () => {
      try {
        sessionStorage.removeItem("sw_seen")
      } catch {
        /* ignore */
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
      setShow3D(true)
    })
  }, [runPortal])

  const exit3D = useCallback(
    (targetSectionId?: string) => {
      runPortal("toHero", () => {
        setShow3D(false)
        // Wait for ScrollWorld/Lenis cleanup frame so native scroll resets reliably to exact top
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (targetSectionId) {
              document
                .getElementById(targetSectionId)
                ?.scrollIntoView({ behavior: "instant" as ScrollBehavior, block: "start" })
            } else {
              document.documentElement.scrollTop = 0
              document.body.scrollTop = 0
              window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
            }
          })
        })
      })
    },
    [runPortal]
  )

  return (
    <div className={`transition-colors duration-300 cursor-hacked ${isDark ? "dark" : ""}`}>
      <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-950 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        {/* Atmospheric Aurora + subtle SVG film-grain overlays */}
        <div aria-hidden="true" className="aurora-backdrop fixed inset-0 z-0 pointer-events-none" />
        <div aria-hidden="true" className="grain-overlay fixed inset-0 z-0 pointer-events-none" />
        <RadarDotGrid />
        {!show3D && <SectionRail />}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:border-2 focus:border-emerald-400 focus:bg-black focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-emerald-300 focus:outline-none"
        >
          Skip to main content
        </a>

        <Header
          introDone
          show3D={show3D}
          onToggle3D={() => (show3D ? exit3D() : enter3D())}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />

        {show3D && (
          <div
            className={`relative z-20 sw-layer-transition ${
              portalState === "closing" ? "is-leaving" : portalState === "opening" ? "is-entering" : ""
            }`}
          >
            <ScrollWorld onEnterTerminal={exit3D} />
          </div>
        )}

        <div
          id="main-terminal"
          className={`relative z-10 pb-24 main-portal-wrap ${
            portalState === "opening" && !show3D ? "is-arriving" : ""
          } ${portalState === "closing" && !show3D ? "is-departing" : ""}`}
        >
          <main id="main-content" className="pt-20 space-y-12 md:space-y-14">
            <HeroSection
              setIsPitchOpen={setIsPitchOpen}
              setIsContactOpen={setIsContactOpen}
            />
            <VelocityMarquee />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <WriteupsSection />
            <SkillsSection />
            <AchievementsSection />
            <CertificationsSection />
            <ContactSection />
          </main>
          <LandscapeAssembly />
        </div>

        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        <PitchModal isOpen={isPitchOpen} onClose={() => setIsPitchOpen(false)} />
        <XrayModeOverlay isOpen={xrayOn} onClose={() => setXrayOn(false)} />
        <SecretKeywords onToggleXray={() => setXrayOn((open) => !open)} />
        {/* Luminous iris-warp transition shared between 3D flight and Hero (no black blink) */}
        <div
          aria-hidden="true"
          data-dir={portalDir}
          className={`sw-portal-veil ${portalState === "closing" ? "is-closing" : portalState === "opening" ? "is-opening" : ""}`}
        >
          <span className="sw-portal-ring" />
          <span className="sw-portal-glow" />
        </div>
        {!show3D && (
          <MagneticDock
            show3D={show3D}
            xrayOn={xrayOn}
            onToggle3D={() => (show3D ? exit3D() : enter3D())}
            onOpenPalette={() => setIsPaletteOpen(true)}
            onToggleXray={() => setXrayOn((open) => !open)}
          />
        )}
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onLaunch3D={enter3D}
          onToggleXray={() => setXrayOn((open) => !open)}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenPitch={() => setIsPitchOpen(true)}
        />
      </div>
    </div>
  )
}
