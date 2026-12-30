"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ParticleWordmark } from "./ParticleWordmark"
import { SpotlightTiltCard } from "./SpotlightTiltCard"
import { CipherText } from "./CipherText"
import { LiveTelemetryTiles } from "./LiveTelemetryTiles"
import { ProjectDossierDrawer } from "./ProjectDossierDrawer"
import { securityProjectsData, collapsedProjectsData, type SecurityProject } from "../lib/data"
import { useScrollReveal } from "../hooks/useScrollReveal"

function BentoProjectCard({
  project,
  index,
  layout = "standard",
  beam = false,
  onOpenDossier,
}: {
  project: SecurityProject
  index: number
  layout?: "standard" | "wide" | "banner"
  beam?: boolean
  onOpenDossier: () => void
}) {
  const isHorizontal = layout === "wide" || layout === "banner"
  const spanClass =
    layout === "banner"
      ? "md:col-span-2 lg:col-span-3"
      : layout === "wide"
        ? "md:col-span-2"
        : ""

  return (
    <SpotlightTiltCard className={`h-full ${spanClass}`}>
      <div className={`relative h-full rounded-xl overflow-hidden ${beam ? "border-beam-wrap p-[1.5px]" : ""}`}>
        <div
          role="button"
          tabIndex={0}
          onClick={onOpenDossier}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              onOpenDossier()
            }
          }}
          className={`card-rise h-full w-full text-left flex flex-col relative bg-slate-950/85 backdrop-blur-md rounded-[11px] p-4 transition-all duration-300 overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            beam
              ? "border border-emerald-400/20"
              : "border border-emerald-500/20 hover:border-cyan-400/55"
          }`}
          data-nh-node="ACCESS: PUBLIC · ACTIVE"
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div
            className={`relative z-10 flex flex-1 ${
              isHorizontal ? "flex-col lg:flex-row gap-4 lg:gap-5 items-stretch" : "flex-col gap-3"
            }`}
          >
            <div
              className={`relative overflow-hidden rounded-lg border border-emerald-500/15 bg-black shrink-0 ${
                layout === "banner"
                  ? "lg:w-[30%] aspect-[16/9]"
                  : layout === "wide"
                    ? "lg:w-[46%] aspect-[16/10]"
                    : "w-full aspect-[16/10]"
              }`}
            >
              <Image
                src={project.img}
                alt={`${project.title} preview`}
                fill
                sizes={
                  layout === "wide" || layout === "banner"
                    ? "(min-width: 1024px) 460px, 100vw"
                    : "(min-width: 1024px) 380px, 100vw"
                }
                loading={index < 3 ? "eager" : "lazy"}
                priority={index === 0}
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </div>

            <div className="flex flex-col justify-between flex-1 min-w-0 font-mono">
              <div>
                <span className="text-[10px] text-emerald-400/90 uppercase tracking-wider">
                  {project.tag}
                </span>
                <h3
                  className={`font-bold text-gray-100 group-hover:text-cyan-200 transition-colors mt-1 ${
                    isHorizontal ? "text-lg sm:text-xl" : "text-base"
                  }`}
                >
                  {project.title}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-1.5 line-clamp-2">
                  {project.summary}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 text-[11px]">
                <span className="text-cyan-300/90 group-hover:text-cyan-200">Dossier →</span>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-0.5 text-gray-400 hover:text-emerald-300 transition-colors"
                >
                  {project.sourceUrl && project.sourceUrl !== project.url ? "Live" : "Source"}
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SpotlightTiltCard>
  )
}

export function ProjectsSection() {
  const ref = useScrollReveal<HTMLElement>()
  const [dossierIndex, setDossierIndex] = useState<number | null>(null)
  const orderIndices = [0, 1, 2, 4, 5, 3]

  return (
    <section
      ref={ref}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-transparent overflow-hidden"
    >
      <div className="container mx-auto max-w-6xl space-y-6 relative z-10">
        <div className="scroll-reveal">
          <h2 id="projects-heading" className="text-lg sm:text-xl font-bold font-mono text-emerald-400 border-b border-emerald-500/20 pb-3">
            <span className="text-emerald-600 mr-1" aria-hidden="true">$</span>
            <CipherText text="projects" />
          </h2>
        </div>

        <div className="text-center">
          <ParticleWordmark text="PROJECTS" />
        </div>

        <div className="scroll-reveal delay-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {orderIndices.map((dataIdx, slot) => {
            const project = securityProjectsData[dataIdx]
            const layout = slot === 0 ? "wide" : slot === 5 ? "banner" : "standard"
            return (
              <BentoProjectCard
                key={project.title}
                project={project}
                index={dataIdx}
                layout={layout}
                beam={dataIdx === 0}
                onOpenDossier={() => setDossierIndex(dataIdx)}
              />
            )
          })}
        </div>

        <div className="scroll-reveal delay-2">
          <LiveTelemetryTiles />
        </div>

        {/* Minimal compact links for secondary builds */}
        <div className="scroll-reveal delay-2 flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-xs text-gray-400">
          <span className="text-[10px] text-gray-600 uppercase tracking-wider">More:</span>
          {collapsedProjectsData.map((p) => (
            <a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-emerald-300 transition-colors"
            >
              {p.title}
              <ArrowUpRight className="w-3 h-3 text-gray-600" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <ProjectDossierDrawer
        projects={securityProjectsData}
        index={dossierIndex}
        onClose={() => setDossierIndex(null)}
        onSelectIndex={(next) => setDossierIndex(next)}
      />
    </section>
  )
}
