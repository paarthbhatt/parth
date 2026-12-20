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
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="scroll-reveal">
          <h2 id="writeups-heading" className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="writeups" />
          </h2>

          <div className="divide-y divide-emerald-500/15 font-mono">
            {writeupsData.map((w, i) => (
              <a
                key={i}
                href={w.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 hover:bg-emerald-500/[0.03] px-2 -mx-2 rounded transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-cyan-400"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[10px] text-cyan-400/80 mb-1">
                    <span>{w.tag}</span>
                    <span className="text-gray-600">·</span>
                    <span className="text-gray-400">{w.platform}</span>
                  </div>
                  <h3 className="text-sm sm:text-[15px] font-semibold text-gray-100 group-hover:text-emerald-300 transition-colors">
                    {w.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-1 max-w-2xl">
                    {w.description}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
