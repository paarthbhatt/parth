# 🛡️ Parth Bhatt — Portfolio & Security Workspace

> **Security Engineer & AI Systems Builder** | **Former Cybersecurity Intern @ DRDO (SAG)** | **4× Hackathon Winner** | **Top 6% TryHackMe**

Live Portfolio: [https://www.parthbhatt.tech](https://www.parthbhatt.tech)

---

## 📌 Overview

Cybersecurity and AI-systems portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

Features a hardened hacker-terminal design paired with live proof-of-work telemetry:

- **Per-request nonce-based CSP** (`middleware.ts`) — zero `'unsafe-inline'` in `script-src`, no wildcard CORS on HTML, and a live browser **Security Posture Self-Audit** (`$ security-posture`).
- **Real-time GitHub stats & 365-day contribution heatmap** (`$ github`) proxied server-side via `/api/github` (REST + optional GraphQL via `GITHUB_TOKEN`, keeping `connect-src 'self'`).
- **Interactive OWASP LLM Top 10 (2025 / v2.0) coverage matrix** (`$ owasp-llm`) mapped candidly to shipped controls and roadmap gaps.
- **Interactive Skills ↔ Projects cross-filter** (`$ skills`) tying claimed skills directly to repos, upstream PRs, and internships.
- **Synchronized Certifications Radar + Constellation + Circuit / Metro Chrono-Track** (`$ certifications`), **Podium Bento + Trophy Ticket Stubs** (`$ achievements`), **Declassified Case Files**, **scroll-linked Experience timeline spine**, and a lightweight **`cobe` v2 dotted 3D globe** in Contact.

---

## ⚡ Tech Stack

| Domain | Technologies |
|---|---|
| **Framework** | Next.js 15 (App Router, Dynamic SSR for CSP nonces) |
| **Language** | TypeScript (Strict Mode) |
| **UI & Visuals** | Tailwind CSS v4, single-quad WebGL GLSL shader, `cobe` v2 globe, custom SVG data visualizations |
| **Icons & Type** | Lucide React, Geist Sans, Geist Mono |
| **Security Headers** | Nonce-based CSP (`middleware.ts`), HSTS Preload, XFO `DENY`, `nosniff`, COOP/CORP, locked `Permissions-Policy`, RFC 9116 `security.txt` |
| **Deployment** | Vercel (Production CI/CD) |

---

## 🚀 Featured Security Engineering Projects

### 🛡️ AI & Agentic Security
- **[Entropy Firewall](https://github.com/paarthbhatt/entropy-firewall)** — Open-source LLM security proxy benchmarked on held-out `NVIDIA/garak` (`53.2% → 75.9% → 91.7%` injection/jailbreak recall, `p50 9.95 ms` w/ INT8 ONNX short-circuit; [benchmarks](https://github.com/paarthbhatt/entropy-firewall/tree/main/benchmarks)).
- **[Agentyc / Agent Sentinel](https://github.com/paarthbhatt/Agentyc)** — Security-focused runtime control plane for autonomous agents with policy checks, tenant-scoped telemetry, incidents, and investigation workflows.
- **[Epimetheus Red](https://github.com/paarthbhatt/epimetheus-red)** — Security testing platform for AI apps & autonomous agents (FastAPI, CLI, SQLite security graph) orchestrating 6 integrations with fail-closed evidence tiers and an explicit publication gate ([live](https://epimetheus-red.vercel.app)).
- **[Agent Incident Tracker](https://paarthbhatt.github.io/agent-incident-tracker/)** — Primary-source-linked public registry of 10 documented AI-agent security incidents (RSS + CC BY 4.0 JSON).
- **[Guardiant Security](https://github.com/paarthbhatt/Guardiant)** — Multi-agent CLI security scanner targeting recurring vulnerabilities in AI-generated code.
- **[Atreides Framework](https://github.com/paarthbhatt/Atreides)** — Agent execution architecture focused on long-context memory compaction and safer tool orchestration.

### 🤝 Upstream Open-Source Contributions
- **[cisco-ai-defense/mcp-scanner#412](https://github.com/cisco-ai-defense/mcp-scanner/pull/412)** *(Merged, Dec 2026)* — Resolved prompt and resource display names consistently across `by_tool`, `by_analyzer`, `by_severity`, and `table` report views (+61 passing tests).

### 🛰️ Security Tooling
- **[SecretVault](https://github.com/paarthbhatt/SecretVault)** — API-key management prototype exploring encrypted storage, access boundaries, and safer secret handling.
- **[WHOIS Lookup CLI](https://github.com/paarthbhatt/Whois-Lookup-Terminal-Tool)** — Parallelized Python CLI for bulk domain WHOIS lookups and threat intel parsing.

---

## 📁 Repository Structure

```
parth/
├── middleware.ts             # Per-request CSP nonce generation & header enforcement
├── app/
│   ├── api/
│   │   ├── github/route.ts   # Server-side GitHub REST/GraphQL + contributions proxy
│   │   └── incidents/route.ts# Server-side agent-incident-tracker feed proxy
│   ├── globals.css           # Master stylesheet & animations
│   ├── layout.tsx            # Async root layout reading x-nonce for JSON-LD + metadata
│   └── page.tsx              # Main portfolio page assembling all sections
│
├── components/
│   ├── HeroSection           # Live IST clock, A+ CSP badge, proof strip, GLSL backdrop, ctOS portrait
│   ├── AboutSection          # DRDO SAG profile & FirewallShieldCanvas
│   ├── ExperienceSection     # Scroll-linked timeline spine with trace telemetry
│   ├── ProjectsSection       # Bento project grid + Declassified Case File drawer
│   ├── OwaspMatrixSection    # Interactive OWASP LLM Top 10 (2025) coverage matrix
│   ├── GitHubSection         # Live KPI tiles, 365-day contribution heatmap, top languages
│   ├── WriteupsSection       # Technical write-ups styled as Case Files
│   ├── SkillsSection         # Interactive Skills ↔ Projects cross-filter
│   ├── AchievementsSection   # Podium bento card (GLSL sheen) + perforated ticket stubs
│   ├── CertificationsSection # Synchronized Security Radar + Constellation + Chrono-Track
│   ├── SecurityPostureCard   # Live HEAD self-audit grading response headers in-browser
│   ├── ContactSection        # Contact card, morphing copy button, & cobe v2 3D globe
│   ├── CobeGlobe             # ~5 kB interactive dotted WebGL globe with arcs
│   ├── GlslShaderSurface     # Single-quad WebGL fragment shader overlay
│   ├── CommandPalette        # Ctrl+K / `/` navigation & action palette
│   └── XrayModeOverlay       # Ctrl+Shift+X blueprint & header inspector
│
├── hooks/                    # useScrollReveal, usePrefersReducedMotion, useModalA11y
├── lib/
│   ├── data.ts               # Centralized portfolio content
│   └── site.ts               # Canonical origin for metadata, robots, sitemap, JSON-LD
├── public/.well-known/security.txt
└── next.config.mjs           # Security headers (HSTS, XFO, XCTO, COOP/CORP, Permissions-Policy)
```

---

## 🛠️ Getting Started

```bash
git clone https://github.com/paarthbhatt/parth.git
cd parth
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Optional environment variable:
- `GITHUB_TOKEN` — read-only GitHub token to switch `/api/github` from the public contributions endpoint to GitHub GraphQL (higher rate limit + exact private activity if enabled).

### Verification

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## 🔒 Security Headers & Hardening

- **Dynamic (`middleware.ts`):** per-request `Content-Security-Policy` with cryptographic `'nonce-...'` on `script-src` (zero `'unsafe-inline'`), strict `connect-src 'self'`, and removal of `Access-Control-Allow-Origin` on HTML responses.
- **Static (`next.config.mjs`):** `Strict-Transport-Security` (`max-age=63072000; includeSubDomains; preload`), `X-XSS-Protection: 0`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, and locked `Permissions-Policy`.

---

## 🌐 Connect & Profiles

- **TryHackMe**: [tryhackme.com/p/paarthbhatt37](https://tryhackme.com/p/paarthbhatt37)
- **Medium Blog**: [medium.com/@paarthbhatt37](https://medium.com/@paarthbhatt37)
- **LinkedIn**: [linkedin.com/in/parth-bhatt-07bb36310](https://www.linkedin.com/in/parth-bhatt-07bb36310/)
- **Twitter / X**: [@thatsparthbhatt](https://x.com/thatsparthbhatt)
- **Email**: [paarthbhatt37@gmail.com](mailto:paarthbhatt37@gmail.com)

---

© 2026 Parth Bhatt. All rights reserved.
