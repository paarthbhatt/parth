"use client"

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
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="scroll-reveal grid md:grid-cols-[330px_1fr] gap-10 lg:gap-16 items-center">
          <div className="flex justify-center">
            <FirewallShieldCanvas size={300} />
          </div>

          <div className="space-y-6 font-mono text-center md:text-left">
            <h2 id="about-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-400">
              <span className="text-emerald-600 mr-2" aria-hidden="true">$</span>
              <CipherText text="whoami" />
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-100 leading-relaxed max-w-2xl mx-auto md:mx-0">
              I break systems to see where assumptions fail, then build the controls that stop them—focused on LLM proxies, MCP runtimes, and offensive tooling.
            </p>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed max-w-xl mx-auto md:mx-0">
              Previously Cyber Security Intern at <span className="text-cyan-400 font-semibold">DRDO (SAG)</span>. Top 6% TryHackMe · 4× Hackathon Winner.
            </p>
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start pt-1">
              {["LLM Proxies", "MCP Runtimes", "Offensive Tooling", "AppSec"].map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/5 text-xs text-emerald-200/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
