"use client"

import { ArrowUpRight, Trophy } from "lucide-react"
import { CipherText } from "./CipherText"
import { ParticleWordmark } from "./ParticleWordmark"
import { GlslShaderSurface } from "./GlslShaderSurface"
import { achievementsData } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

/** Deterministic mini CSS barcode pattern derived from index + title length. */
function BarcodeStrip({ seed }: { seed: number }) {
  const widths = Array.from({ length: 18 }, (_, i) => ((seed * 7 + i * 13) % 3) + 1)
  return (
    <div aria-hidden="true" className="flex items-stretch gap-[2px] h-5 opacity-45">
      {widths.map((w, i) => (
        <span
          key={i}
          className={i % 2 === 0 ? "bg-emerald-400/80" : "bg-cyan-300/60"}
          style={{ width: `${w}px` }}
        />
      ))}
    </div>
  )
}

export function AchievementsSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [hero, ...rest] = achievementsData

  return (
    <section
      ref={ref}
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="container mx-auto max-w-6xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <h2 id="achievements-heading" className="text-lg sm:text-xl font-bold text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="achievements" />
          </h2>
        </div>

        <div className="scroll-reveal text-center mb-6">
          <ParticleWordmark text="ACHIEVEMENTS" />
        </div>

        {/* Tier 1: Hero Podium Card with Single-Quad GLSL Shader Backdrop */}
        {hero && (
          <div className="scroll-reveal delay-1 relative rounded-2xl border border-cyan-400/45 bg-slate-950/85 backdrop-blur-md overflow-hidden shadow-[0_0_32px_rgba(6,182,212,0.16)] mb-5">
            <div className="absolute inset-0 pointer-events-none opacity-65">
              <GlslShaderSurface intensity={0.75} />
            </div>

            <div className="relative z-10 grid md:grid-cols-[1fr_auto] gap-5 p-5 sm:p-7 items-center">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-cyan-400/50 bg-cyan-500/15 text-cyan-200 font-semibold">
                    <Trophy className="w-3 h-3" aria-hidden="true" />
                    Featured Win
                  </span>
                  <span className="text-emerald-300">{hero.issuer}</span>
                  <span className="text-gray-600">·</span>
                  <span className="text-gray-400">{hero.date}</span>
                  <span className="px-2 py-0.5 rounded border border-emerald-500/30 bg-black/50 text-emerald-400">
                    RANK_02 {"//"} VERIFIED
                  </span>
                </div>

                <h3 className="text-lg sm:text-2xl font-black text-white leading-tight">
                  {hero.title}
                </h3>
                <p className="text-sm font-semibold text-emerald-300">{hero.subtitle}</p>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-2xl">
                  {hero.description}
                </p>

                {"links" in hero && hero.links && (
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    {hero.links.hackathon && (
                      <a
                        href={hero.links.hackathon}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 text-xs transition-colors"
                      >
                        Event
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {hero.links.github && (
                      <a
                        href={hero.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-500/35 bg-black/60 text-emerald-200 hover:border-emerald-400 text-xs transition-colors"
                      >
                        Source
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                    {hero.links.live && (
                      <a
                        href={hero.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-emerald-500/35 bg-black/60 text-gray-200 hover:text-cyan-200 hover:border-cyan-400 text-xs transition-colors"
                      >
                        Live Demo
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Right podium stamp */}
              <div className="hidden md:flex flex-col items-end justify-between gap-4 border-l border-dashed border-cyan-400/30 pl-6 py-1 shrink-0">
                <div className="text-right">
                  <div className="text-[10px] uppercase tracking-widest text-cyan-400/80">Prize Award</div>
                  <div className="text-3xl font-black bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                    $850
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <BarcodeStrip seed={hero.title.length + 11} />
                  <span className="text-[9px] text-gray-500 tracking-widest">PASS-HF2-2026</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tier 2: Perforated Trophy Ticket Stubs (zero slider, 100% visible) */}
        <div className="scroll-reveal delay-2 grid grid-cols-1 md:grid-cols-3 gap-4">
          {rest.map((a, idx) => (
            <article
              key={a.title}
              className="ticket-stub relative flex flex-col justify-between rounded-xl border border-emerald-500/25 bg-slate-950/80 backdrop-blur-md hover:border-emerald-400/55 transition-colors overflow-hidden"
            >
              {/* Side perforation notches */}
              <span aria-hidden="true" className="ticket-notch ticket-notch-left" />
              <span aria-hidden="true" className="ticket-notch ticket-notch-right" />

              {/* Main ticket body */}
              <div className="p-4 sm:p-5 flex-1">
                <div className="flex items-center justify-between gap-2 text-[10px] mb-2">
                  <span className="text-emerald-400 truncate">{a.issuer}</span>
                  <span className="text-gray-500 shrink-0">{a.date}</span>
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold text-gray-100 leading-snug">
                  {a.title}
                </h3>
                <p className="text-xs text-cyan-300/90 mt-1">{a.subtitle}</p>
                <p className="text-xs text-gray-400 leading-relaxed mt-2">
                  {a.description}
                </p>
              </div>

              {/* Dashed tear line + stub metadata */}
              <div className="border-t border-dashed border-emerald-500/25 bg-black/45 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-2.5">
                <div className="min-w-0">
                  {"links" in a && a.links ? (
                    <div className="flex flex-wrap gap-3 text-[10px] text-cyan-300">
                      {a.links.hackathon && (
                        <a href={a.links.hackathon} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          Event ↗
                        </a>
                      )}
                      {a.links.github && (
                        <a href={a.links.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          Source ↗
                        </a>
                      )}
                      {a.links.live && (
                        <a href={a.links.live} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          Live ↗
                        </a>
                      )}
                    </div>
                  ) : (
                    <span className="text-[9px] text-gray-500 tracking-widest uppercase">
                      STUB-0{idx + 2} {"//"} {a.date}
                    </span>
                  )}
                </div>
                <BarcodeStrip seed={idx * 5 + a.title.length} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
