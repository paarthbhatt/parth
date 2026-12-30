import { CipherText } from "./CipherText"
import { ParticleWordmark } from "./ParticleWordmark"
import { HorizontalSlider } from "./HorizontalSlider"
import { certificationsHighlight, certificationsOther } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function CertificationsSection() {
  const ref = useScrollReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      id="certifications"
      aria-labelledby="certifications-heading"
      className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="scroll-reveal">
          <h2 id="certifications-heading" className="text-lg sm:text-xl font-bold font-mono text-emerald-400 mb-6 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="certifications" />
          </h2>
        </div>
        <div className="scroll-reveal text-center mb-6">
          <ParticleWordmark text="CERTIFICATIONS" />
        </div>

        <div className="scroll-reveal delay-1">
          <HorizontalSlider ariaLabel="Certifications slider">
            {certificationsHighlight.map((cert, index) => (
              <div
                key={index}
                className="snap-start w-[min(100%,380px)] min-w-[250px] sm:min-w-[310px] flex flex-col justify-between rounded-xl p-5 bg-slate-950/75 backdrop-blur-md border border-emerald-500/20 hover:border-cyan-400/45 transition-colors font-mono"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] mb-2">
                    <span className="text-emerald-400">{cert.issuer}</span>
                    <span className="text-gray-500">{cert.date}</span>
                  </div>
                  <h3 className="text-sm font-bold text-gray-100 leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed mt-2 line-clamp-2">
                    {cert.description}
                  </p>
                </div>

                {cert.verify && (
                  <div className="mt-3 pt-2.5 border-t border-emerald-500/15">
                    <a
                      href={cert.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-cyan-300 hover:underline"
                    >
                      Verify credential ↗
                    </a>
                  </div>
                )}
              </div>
            ))}
          </HorizontalSlider>
        </div>

        {certificationsOther.length > 0 && (
          <div className="scroll-reveal delay-2 mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] text-gray-400">
            <span className="text-[10px] text-gray-600 uppercase tracking-wider">Foundational:</span>
            {certificationsOther.map((c) => (
              <span key={c.title}>
                {c.title} <span className="text-gray-600">({c.issuer})</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
