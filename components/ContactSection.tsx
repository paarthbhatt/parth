"use client"

import { useState } from "react"
import { Mail, Phone, Linkedin, Github, Twitter, ArrowUpRight, Copy, Check } from "lucide-react"
import { CipherText } from "./CipherText"
import { CobeGlobe } from "./CobeGlobe"
import { contactInfo, ctfProfiles, socialLinks } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

const iconBtn =
  "grid place-items-center w-9 h-9 rounded-full border border-emerald-500/30 bg-slate-950/70 text-emerald-300 hover:border-cyan-400 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"

export function ContactSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(contactInfo.email).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden transition-shadow duration-300 rounded-2xl"
    >
      <div className="container mx-auto max-w-5xl relative z-10 font-mono">
        <div className="scroll-reveal">
          <h2 id="contact-heading" className="text-lg sm:text-xl font-bold text-emerald-400 border-b border-emerald-500/20 pb-3 mb-6">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="contact" />
          </h2>

          <div className="grid md:grid-cols-[1fr_240px] gap-8 items-center">
            <div className="space-y-6">
              <p className="text-sm text-gray-300 leading-relaxed max-w-xl">
                Open to security engineering, AI/agent security, and offensive-research roles. Based in New Delhi, India — remote-friendly across time zones.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 text-xs sm:text-sm">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-2 text-emerald-300 hover:text-cyan-200 transition-colors break-all"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {contactInfo.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[10px] transition-all active:scale-95 ${
                    copied
                      ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                      : "border-emerald-500/30 bg-black/60 text-gray-300 hover:border-cyan-400 hover:text-cyan-200"
                  }`}
                >
                  {copied ? <Check className="w-3 h-3" aria-hidden="true" /> : <Copy className="w-3 h-3" aria-hidden="true" />}
                  <span>{copied ? "COPIED" : "Copy"}</span>
                </button>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="inline-flex items-center gap-2 text-gray-300 hover:text-emerald-300 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  {contactInfo.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={contactInfo.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400 transition-colors"
                  >
                    Résumé (PDF)
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={ctfProfiles.tryhackme}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-400 hover:text-emerald-300 transition-colors"
                  >
                    TryHackMe ↗
                  </a>
                  <a
                    href={ctfProfiles.medium}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-400 hover:text-cyan-300 transition-colors"
                  >
                    Medium ↗
                  </a>
                </div>

                <nav aria-label="Connect links" className="flex items-center gap-2">
                  <a href={`mailto:${contactInfo.email}`} aria-label="Email Parth Bhatt" className={iconBtn}>
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconBtn}>
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconBtn}>
                    <Github className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="X" className={iconBtn}>
                    <Twitter className="w-4 h-4" aria-hidden="true" />
                  </a>
                </nav>
              </div>
            </div>

            {/* Interactive 5 kB cobe 3D dotted globe */}
            <div className="flex flex-col items-center">
              <CobeGlobe className="w-52 h-52 sm:w-56 sm:h-56" />
              <span className="mt-4 text-[10px] text-gray-500">drag globe to rotate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
