import { CipherText } from "./CipherText"
import { FirewallShieldCanvas } from "./FirewallShieldCanvas"
import { useScrollReveal } from "../hooks/useScrollReveal"

export function AboutSection() {
  const ref = useScrollReveal<HTMLElement>()
  return (
    <section
      ref={ref}
      id="about"
      aria-labelledby="about-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl relative z-10">
        <div className="scroll-reveal grid md:grid-cols-[240px_1fr] gap-8 items-center">
          <div className="flex justify-center">
            <FirewallShieldCanvas size={220} />
          </div>

          <div className="space-y-4 font-mono">
            <h2 id="about-heading" className="text-lg sm:text-xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
              <CipherText text="whoami" />
            </h2>
            <p className="text-sm sm:text-[15px] text-gray-200 leading-relaxed max-w-lg">
              I break systems to see where assumptions fail, then build the controls that stop them—focused on LLM proxies, MCP runtimes, and offensive tooling.
            </p>
            <p className="text-xs text-gray-400 leading-relaxed">
              Previously Cyber Security Intern at <span className="text-cyan-400">DRDO (SAG)</span>. Top 6% TryHackMe · 4× Hackathon Winner.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
