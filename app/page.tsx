"use client"

import { useState, useEffect } from "react"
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
import { OwaspMatrixSection } from "@/components/OwaspMatrixSection"
import { GitHubSection } from "@/components/GitHubSection"
import { WriteupsSection } from "@/components/WriteupsSection"
import { ExperienceSection } from "@/components/ExperienceSection"
import { SkillsSection } from "@/components/SkillsSection"
import { CertificationsSection } from "@/components/CertificationsSection"
import { AchievementsSection } from "@/components/AchievementsSection"
import { SecurityPostureCard } from "@/components/SecurityPostureCard"
import { ContactSection } from "@/components/ContactSection"
import { ContactModal } from "@/components/ContactModal"
import { PitchModal } from "@/components/PitchModal"

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isPitchOpen, setIsPitchOpen] = useState(false)
  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [xrayOn, setXrayOn] = useState(false)
  const [isDark, setIsDark] = useState(true)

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

  return (
    <div className={`transition-colors duration-300 cursor-hacked ${isDark ? "dark" : ""}`}>
      <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-950 px-4 sm:px-6 lg:px-8 overflow-x-clip">
        {/* Atmospheric Aurora + subtle SVG film-grain overlays */}
        <div aria-hidden="true" className="aurora-backdrop fixed inset-0 z-0 pointer-events-none" />
        <div aria-hidden="true" className="grain-overlay fixed inset-0 z-0 pointer-events-none" />
        <RadarDotGrid />
        <SectionRail />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:border-2 focus:border-emerald-400 focus:bg-black focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-emerald-300 focus:outline-none"
        >
          Skip to main content
        </a>

        <Header introDone onOpenPalette={() => setIsPaletteOpen(true)} />

        <div id="main-terminal" className="relative z-10 pb-24">
          <main id="main-content" className="pt-20 space-y-12 md:space-y-14">
            <HeroSection
              setIsPitchOpen={setIsPitchOpen}
              setIsContactOpen={setIsContactOpen}
            />
            <VelocityMarquee />
            <AboutSection />
            <ExperienceSection />
            <ProjectsSection />
            <OwaspMatrixSection />
            <GitHubSection />
            <WriteupsSection />
            <SkillsSection />
            <AchievementsSection />
            <CertificationsSection />
            <SecurityPostureCard />
            <ContactSection />
          </main>
          <LandscapeAssembly />
        </div>

        <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
        <PitchModal isOpen={isPitchOpen} onClose={() => setIsPitchOpen(false)} />
        <XrayModeOverlay isOpen={xrayOn} onClose={() => setXrayOn(false)} />
        <SecretKeywords onToggleXray={() => setXrayOn((open) => !open)} />

        <MagneticDock
          xrayOn={xrayOn}
          onOpenPalette={() => setIsPaletteOpen(true)}
          onToggleXray={() => setXrayOn((open) => !open)}
        />
        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onToggleXray={() => setXrayOn((open) => !open)}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenPitch={() => setIsPitchOpen(true)}
        />
      </div>
    </div>
  )
}
