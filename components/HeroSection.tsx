"use client"

import { ParticleDispersion } from "./ParticleDispersion"
import { NameDisplay } from "./NameDisplay"

const PROOF_METRICS = [
  { value: "DRDO", label: "Ex-SAG Intern" },
  { value: "4×", label: "Hackathon Winner" },
  { value: "Top 6%", label: "TryHackMe Global" },
  { value: "6", label: "Flagship Builds" },
]

export function HeroSection({
  setIsPitchOpen,
  setIsContactOpen,
}: { setIsPitchOpen: (open: boolean) => void; setIsContactOpen: (open: boolean) => void }) {
  return (
    <section className="relative min-h-[calc(100svh-5rem)] flex items-center overflow-hidden bg-transparent px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 pb-24">
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Commanding portfolio headline, value prop, CTAs, and proof strip */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            {/* Subtle availability status eyebrow */}
            <div className="hero-stagger-1 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/5 backdrop-blur-sm font-mono text-[11px] sm:text-xs text-emerald-300/95 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] motion-safe:animate-pulse" aria-hidden="true" />
              <span>Security Engineering &amp; AI Systems · New Delhi</span>
            </div>

            {/* Oversized Name */}
            <h1 className="hero-stagger-2 mb-3 leading-[0.98]">
              <NameDisplay
                glitch={false}
                className="!text-5xl sm:!text-6xl lg:!text-[4.5rem] xl:!text-[5.25rem] block"
              />
            </h1>

            {/* Commanding positioning lines */}
            <p className="hero-stagger-3 font-mono text-lg sm:text-xl md:text-2xl text-gray-100 font-semibold leading-snug mb-2.5">
              Security Engineer &amp; AI Systems Builder
            </p>
            <p className="hero-stagger-4 font-mono text-sm sm:text-base text-cyan-300/90 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-6">
              Breaking and securing LLM agents, MCP runtimes, and web applications — turning offensive research into open-source defensive controls.
            </p>

            {/* Primary Actions */}
            <div className="hero-stagger-5 flex flex-wrap gap-3.5 justify-center lg:justify-start items-center mb-7">
              <a
                href="/Parth_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn group"
                aria-label="Open Resume PDF"
              >
                <span className="cyber-btn__label">RESUME</span>
              </a>
              <button type="button" onClick={() => setIsPitchOpen(true)} className="cyber-btn" aria-label="Open My Pitch">
                <span className="cyber-btn__label">MY&nbsp;PITCH</span>
              </button>
              <button type="button" onClick={() => setIsContactOpen(true)} className="cyber-btn" aria-label="Open Hire Me">
                <span className="cyber-btn__label">HIRE&nbsp;ME</span>
              </button>
            </div>

            {/* Verified Proof-Point Strip */}
            <div className="hero-stagger-5 pt-5 border-t border-emerald-500/20 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl mx-auto lg:mx-0 font-mono">
              {PROOF_METRICS.map((item) => (
                <div key={item.label} className="text-center lg:text-left">
                  <div className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-none">
                    {item.value}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1.5 uppercase tracking-wider">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Large interactive pixel-dispersion portrait focal anchor */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="hero-stagger-1 relative group">
              <div className="avatar-outer-ring-2" />
              <div className="avatar-outer-ring" />
              <div className="absolute -inset-3 bg-gradient-to-tr from-emerald-500/40 via-cyan-400/25 to-blue-500/30 rounded-full blur-2xl opacity-70 group-hover:opacity-95 transition-opacity motion-safe:animate-pulse" />
              <ParticleDispersion
                src="/parth-bhatt-portrait.webp"
                alt="Parth Bhatt"
                className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 xl:w-[22rem] xl:h-[22rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
