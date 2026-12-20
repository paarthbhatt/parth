import { CipherText } from "./CipherText"
import { experienceData } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function ExperienceSection() {
  const ref = useScrollReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      id="experience"
      aria-labelledby="experience-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="scroll-reveal">
          <h2 id="experience-heading" className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="experience" />
          </h2>

          <div className="space-y-4 font-mono">
            {experienceData.map((e, i) => {
              const isPrimary = i === 0
              return (
                <div
                  key={i}
                  className={`scroll-reveal delay-${Math.min(i + 1, 4)} rounded-lg px-4 py-3.5 transition-colors border-l-2 ${
                    isPrimary
                      ? "border-cyan-400 bg-cyan-950/15"
                      : "border-emerald-500/25 hover:border-emerald-400/60 bg-black/25"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <div>
                      <span className={`font-bold text-sm ${isPrimary ? "text-cyan-300" : "text-emerald-300"}`}>
                        {e.role}
                      </span>
                      <span className="text-gray-500 mx-2">·</span>
                      <span className="text-xs sm:text-sm text-gray-300">{e.org}</span>
                    </div>
                    <span className="text-[11px] text-gray-500 shrink-0">{e.when}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed mt-1.5 max-w-2xl">
                    {e.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
