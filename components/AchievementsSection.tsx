import { CipherText } from "./CipherText"
import { ParticleWordmark } from "./ParticleWordmark"
import { HorizontalSlider } from "./HorizontalSlider"
import { achievementsData } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function AchievementsSection() {
  const ref = useScrollReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="scroll-reveal">
          <h2 id="achievements-heading" className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="achievements" />
          </h2>
        </div>
        <div className="scroll-reveal text-center mb-6">
          <ParticleWordmark text="ACHIEVEMENTS" />
        </div>

        <div className="scroll-reveal delay-1">
          <HorizontalSlider ariaLabel="Achievements slider">
            {achievementsData.map((a, index) => (
              <div
                key={index}
                className={`snap-start w-[min(100%,420px)] min-w-[260px] sm:min-w-[340px] flex flex-col justify-between rounded-xl p-5 backdrop-blur-md font-mono border transition-colors ${
                  index === 0
                    ? "bg-slate-950/85 border-cyan-400/45 shadow-[0_0_24px_rgba(6,182,212,0.14)]"
                    : "bg-slate-950/75 border-emerald-500/20 hover:border-emerald-400/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] mb-2">
                    <span className="text-cyan-400">{a.issuer}</span>
                    <span className="text-gray-500">{a.date}</span>
                  </div>
                  <h3 className={`text-sm sm:text-base font-bold leading-snug ${index === 0 ? "text-cyan-200" : "text-gray-100"}`}>
                    {a.title}
                  </h3>
                  <p className="text-xs text-emerald-400/90 mt-1">{a.subtitle}</p>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2 line-clamp-2">
                    {a.description}
                  </p>
                </div>

                {"links" in a && a.links ? (
                  <div className="mt-4 pt-3 border-t border-emerald-500/15 flex flex-wrap gap-3 text-[10px] text-cyan-300">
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
                ) : null}
              </div>
            ))}
          </HorizontalSlider>
        </div>
      </div>
    </section>
  )
}
