"use client"

type FlowStep = {
  label: string
  sub?: string
  accent: "emerald" | "cyan" | "blue" | "amber"
}

type DiagramSpec = {
  caption: string
  steps: FlowStep[]
  side?: string
}

const ACCENT: Record<FlowStep["accent"], { stroke: string; fill: string; text: string }> = {
  emerald: { stroke: "#10b981", fill: "rgba(16,185,129,0.12)", text: "#6ee7b7" },
  cyan: { stroke: "#06b6d4", fill: "rgba(6,182,212,0.12)", text: "#67e8f9" },
  blue: { stroke: "#3b82f6", fill: "rgba(59,130,246,0.12)", text: "#93c5fd" },
  amber: { stroke: "#f59e0b", fill: "rgba(245,158,11,0.12)", text: "#fcd34d" },
}

const DIAGRAMS: Record<string, DiagramSpec> = {
  "Entropy Firewall": {
    caption: "REQUEST → SANITIZE → SCORE → REDACT PIPELINE",
    steps: [
      { label: "Client", sub: "OpenAI API", accent: "cyan" },
      { label: "8× Decode", sub: "Fixed-point", accent: "emerald" },
      { label: "24 Rules", sub: "OWASP + Unicode", accent: "emerald" },
      { label: "ONNX", sub: "<5 ms local", accent: "blue" },
      { label: "DLP Out", sub: "Redact PII", accent: "amber" },
    ],
    side: "bcrypt auth · Redis rate-limit · Postgres audit · Prometheus /metrics",
  },
  "Agentyc / Agent Sentinel": {
    caption: "PRE-EXECUTION MCP POLICY BOUNDARY",
    steps: [
      { label: "Agent", sub: "HMAC key", accent: "cyan" },
      { label: "MCP Proxy", sub: "/enforce/action", accent: "emerald" },
      { label: "6 Checks", sub: "Intent · Policy · Risk", accent: "blue" },
      { label: "Gate", sub: "Allow / Hold", accent: "amber" },
      { label: "Replay", sub: "SQL telemetry", accent: "emerald" },
    ],
    side: "Tenant-scoped sessions · CSRF protection · memory quarantine",
  },
  "Epimetheus Red": {
    caption: "FAIL-CLOSED ASSESSMENT & PUBLICATION GATE",
    steps: [
      { label: "Target", sub: "Repo / MCP / URL", accent: "cyan" },
      { label: "6 Engines", sub: "Scoped select", accent: "blue" },
      { label: "LLM Judge", sub: "+ Repro", accent: "emerald" },
      { label: "Pub Gate", sub: "Attested only", accent: "amber" },
      { label: "Retest", sub: "Replay fix", accent: "emerald" },
    ],
    side: "SQLite security graph · Guardiant · Entropy · Leviathan · Atreides · Agentyc · Hunter",
  },
  "Agent Incident Tracker": {
    caption: "CURATED PRIMARY-SOURCE PUBLISHING FLOW",
    steps: [
      { label: "Advisories", sub: "Primary links", accent: "cyan" },
      { label: "Review", sub: "Manual verify", accent: "amber" },
      { label: "JSON", sub: "10 entries", accent: "emerald" },
      { label: "build.py", sub: "Static gen", accent: "blue" },
      { label: "Publish", sub: "Pages + RSS", accent: "emerald" },
    ],
    side: "CC BY 4.0 open dataset · Confirmed / Reported status tags",
  },
  "Guardiant Security": {
    caption: "AI-GENERATED CODE MULTI-AGENT SCANNER",
    steps: [
      { label: "AI Code", sub: "Cursor · Copilot", accent: "cyan" },
      { label: "CLI", sub: "Node 20+", accent: "blue" },
      { label: "Agents", sub: "Multi-pass", accent: "emerald" },
      { label: "Frameworks", sub: "VCVF · CVC · TIEF", accent: "amber" },
      { label: "CI Gate", sub: "GH Actions", accent: "emerald" },
    ],
    side: "MIT open-source · targets patterns skipped by generic rules",
  },
  "Atreides Framework": {
    caption: "LONG-CONTEXT MEMORY & TOOL ORCHESTRATION",
    steps: [
      { label: "Context", sub: "Long runs", accent: "cyan" },
      { label: "Compactor", sub: "Keep invariants", accent: "emerald" },
      { label: "State", sub: "Continuity", accent: "blue" },
      { label: "Boundary", sub: "Tool policy", accent: "amber" },
      { label: "MCP Tools", sub: "Scoped exec", accent: "emerald" },
    ],
    side: "TypeScript runtime · deterministic multi-step isolation",
  },
}

/**
 * Crisp inline SVG architecture diagram tailored to each flagship project.
 */
export function DossierDiagram({ title }: { title: string }) {
  const spec = DIAGRAMS[title]
  if (!spec) return null

  const n = spec.steps.length
  const boxW = 98
  const boxH = 54
  const gap = 22
  const padX = 14
  const totalW = padX * 2 + n * boxW + (n - 1) * gap
  const cy = 44

  return (
    <div className="rounded-xl border border-cyan-500/25 bg-[#020b0d] p-3.5 sm:p-4 overflow-hidden">
      <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[9px] sm:text-[10px] tracking-[0.16em]">
        <span className="text-cyan-300/90">ARCHITECTURE</span>
        <span className="text-gray-500 truncate">{spec.caption}</span>
      </div>

      <svg
        viewBox={`0 0 ${totalW} 94`}
        className="w-full h-auto"
        role="img"
        aria-label={`${title} architecture diagram`}
      >
        <defs>
          <marker
            id="dossier-arrow"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M0 1 L7 4 L0 7 Z" fill="#22d3ee" opacity="0.85" />
          </marker>
        </defs>

        {spec.steps.map((step, i) => {
          const x = padX + i * (boxW + gap)
          const y = cy - boxH / 2
          const c = ACCENT[step.accent]
          const nextX = x + boxW + gap - 3

          return (
            <g key={step.label}>
              {i < n - 1 && (
                <>
                  <line
                    x1={x + boxW + 2}
                    y1={cy}
                    x2={nextX}
                    y2={cy}
                    stroke="#22d3ee"
                    strokeOpacity="0.6"
                    strokeWidth="1.4"
                    strokeDasharray="4 3"
                    markerEnd="url(#dossier-arrow)"
                    className="arch-beam-dash"
                  />
                </>
              )}
              <rect
                x={x}
                y={y}
                width={boxW}
                height={boxH}
                rx="9"
                fill={c.fill}
                stroke={c.stroke}
                strokeOpacity="0.65"
                strokeWidth="1.2"
              />
              <text
                x={x + boxW / 2}
                y={cy - 4}
                textAnchor="middle"
                fill="#f1f5f9"
                fontSize="11"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                {step.label}
              </text>
              {step.sub && (
                <text
                  x={x + boxW / 2}
                  y={cy + 13}
                  textAnchor="middle"
                  fill={c.text}
                  fontSize="8.5"
                  fontFamily="ui-monospace, SFMono-Regular, monospace"
                >
                  {step.sub}
                </text>
              )}
            </g>
          )
        })}
      </svg>

      {spec.side && (
        <div className="mt-2 pt-2 border-t border-emerald-500/15 font-mono text-[10px] text-gray-400 text-center">
          {spec.side}
        </div>
      )}
    </div>
  )
}
