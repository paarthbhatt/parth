"use client"

import { ArrowUpRight } from "lucide-react"
import { CipherText } from "./CipherText"
import { writeupsData } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function WriteupsSection() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="writeups"
      aria-labelledby="writeups-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6 border-b border-emerald-500/20 pb-3">
            <h2 id="writeups-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="writeups" />
            </h2>
            <span className="text-[10px] text-gray-500 uppercase tracking-wider">
              case files · hover to inspect
            </span>
          </div>

          <div className="space-y-3">
            {writeupsData.map((w, i) => (
              <a
                key={i}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-500/15 bg-slate-950/65 hover:border-cyan-400/45 hover:bg-emerald-500/[0.04] px-4 py-3.5 transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[10px] mb-1">
                    <span className="px-1.5 py-0.5 rounded border border-emerald-500/30 bg-black/60 text-emerald-400 font-bold">
                      CF-0{i + 1}
                    </span>
                    <span className="text-cyan-400/90">{w.tag}</span>
                    <span className="text-gray-600">·</span>
                    <span className="text-gray-400">{w.platform}</span>
                    <span className="px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300/80 text-[9px] uppercase">
                      declassified
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-gray-100 group-hover:text-emerald-300 transition-colors">
                    {w.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2 max-w-2xl">
                    {w.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0 text-[10px] text-gray-500 group-hover:text-cyan-300 transition-colors">
                  <span className="hidden sm:inline">OPEN FILE</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
