import {
  Shield,
  Eye,
  Building,
  Award,
  Users,
  BrainCircuit,
  Crosshair,
  Radar,
  Github,
} from "lucide-react"

/* ───────────────────────────────────────────────
   CERTIFICATIONS — primary credentials + foundational courses
   ─────────────────────────────────────────────── */

export type CertificationItem = {
  title: string
  issuer: string
  date: string
  icon: typeof Shield
  bgGradient: string
  description: string
  verify?: string
}

/** Primary certifications shown as full slider cards */
export const certificationsHighlight: CertificationItem[] = [
  {
    title: "ICS Cybersecurity Risks, Vulnerabilities and Threats (3 courses)",
    issuer: "CISA",
    date: "2025",
    icon: Building,
    bgGradient: "from-blue-600 to-indigo-600",
    description:
      "Training on Industrial Control Systems (ICS) security covering threat vectors, vulnerabilities, and mitigation strategies.",
  },
  {
    title: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco",
    date: "2025",
    icon: Shield,
    bgGradient: "from-blue-500 to-cyan-600",
    description:
      "Structured track covering threat detection, incident response, network defense, and security operations fundamentals.",
  },
  {
    title: "arcX Foundation Level Threat Intelligence Analyst",
    issuer: "arcX",
    date: "2025",
    icon: Eye,
    bgGradient: "from-red-500 to-pink-600",
    description:
      "Foundation assessment in cyber threat intelligence analysis, CTI frameworks, and threat hunting fundamentals.",
  },
  {
    title: "GitHub Foundations",
    issuer: "GitHub",
    date: "2025",
    icon: Github,
    bgGradient: "from-slate-500 to-gray-700",
    description:
      "Official GitHub exam covering repository management, GitHub Actions CI/CD workflows, and collaborative security practices.",
  },
  {
    title: "CAISO — Certified AI Security Officer",
    issuer: "CISO Network Academy",
    date: "2026",
    icon: BrainCircuit,
    bgGradient: "from-cyan-500 to-blue-600",
    description:
      "Peer-led tabletop assessment covering AI security program governance, third-party vendor risk, compliance, and incident briefings.",
    verify: "https://cisonetwork.com/verify/caiso/285df881-d1a9-4fce-8cd2-95986e72c828",
  },
  {
    title: "CAIT — Certified AI Threat Hunter",
    issuer: "CISO Network Academy",
    date: "2026",
    icon: Crosshair,
    bgGradient: "from-cyan-500 to-indigo-600",
    description:
      "Timed tabletop assessment covering LLM-assisted detection, model poisoning, prompt injection forensics, and synthetic identity threats.",
    verify: "https://cisonetwork.com/verify/cait/e7832d56-4b94-40f6-ba32-e655ac3b7069",
  },
  {
    title: "CATP — Certified AI Trust Practitioner",
    issuer: "CISO Network Academy",
    date: "2026",
    icon: Radar,
    bgGradient: "from-cyan-500 to-teal-600",
    description:
      "Tabletop assessment covering prompt injection triage, poisoned training data, adversarial inputs, and AI-assisted phishing playbooks.",
    verify: "https://cisonetwork.com/verify/70ebf952-79bd-40ff-82d4-e8ebf1de632f",
  },
]

/** Foundational courses & bootcamps shown as compact badges */
export const certificationsOther = [
  { title: "Advent of Cyber 2025", issuer: "TryHackMe" },
  { title: "Pre-Security Path", issuer: "TryHackMe" },
  { title: "Cybersecurity 101", issuer: "TryHackMe" },
  { title: "Introduction to Cybersecurity", issuer: "Cisco" },
  { title: "XSS Defense Bootcamp", issuer: "DevTown" },
]

/* ───────────────────────────────────────────────
   ACHIEVEMENTS — competition wins (kept distinct from certifications)
   ─────────────────────────────────────────────── */

export const achievementsData = [
  {
    title: "2nd Place – GDG Cloud New Delhi HackFest 2.0",
    subtitle: "$850 Prize | Powered by Turgon AI",
    issuer: "GDG Cloud New Delhi",
    date: "Feb 2026",
    icon: Award,
    bgGradient: "from-slate-500 to-blue-600",
    description:
      "Placed 2nd ($850 prize) at HackFest 2.0 (21–22 Feb 2026), building and deploying a live AI-powered project on Vercel under 24-hour competition constraints.",
    links: {
      hackathon: "https://www.commudle.com/communities/gdgcloudnd/hackathons/hackfest-2-0",
      github: "https://github.com/paarthbhatt/Hackfest_Hackathon_Project",
      live: "https://hackfest-hackathon-project.vercel.app/",
    },
  },
  {
    title: "Winner – MCA Eagles' CodeNest 2025",
    subtitle: "Top 3 in App Category",
    issuer: "Devpost",
    date: "Feb 2025",
    icon: Award,
    bgGradient: "from-yellow-500 to-orange-600",
    description:
      "Top-3 finish in the App Category for EcoTrack, shipped and judged via Devpost.",
    links: {
      hackathon: "https://devpost.com/software/ecotrack-i98tyk",
      github: "https://github.com/paarthbhatt/EcoTrack",
      live: "https://eco-track-chi.vercel.app/",
    },
  },
  {
    title: "1st Position – Design Dojo",
    subtitle: "siNUsoid V8 Winner",
    issuer: "NIIT University",
    date: "2025",
    icon: Users,
    bgGradient: "from-green-500 to-emerald-600",
    description:
      "First place in NIIT University's Design Dojo competition at siNUsoid V8.",
  },
  {
    title: "Hackorate Hackathon",
    subtitle: "Top-tier ranking",
    issuer: "siNUsoid V9 - NIIT University",
    date: "2025",
    icon: Award,
    bgGradient: "from-purple-500 to-violet-600",
    description:
      "Top-tier finish in siNUsoid V9's rapid engineering and build competition.",
  },
]

/* ───────────────────────────────────────────────
   PROJECTS — factual engineering scope & honest limits
   ─────────────────────────────────────────────── */

export type SecurityProject = {
  title: string
  tag: string
  img: string
  summary: string
  description: string
  url: string
  sourceUrl?: string
  featured?: boolean
  dossier: {
    problem: string
    architecture: string
    highlights: string[]
    limits: string
  }
}

export const securityProjectsData: SecurityProject[] = [
  {
    title: "Entropy Firewall",
    tag: "LLM Security Proxy · Python",
    img: "/entropy-firewall.webp",
    summary: "OpenAI-compatible proxy: 24 OWASP rules, INT8 ONNX, 91.7% garak recall.",
    description:
      "OpenAI-compatible proxy with 24 regex rules across 8 OWASP-aligned categories, recursive decoding + homoglyph/unicode-escape folding, indirect-injection checks, INT8 DeBERTa ONNX classification (91.7% injection/jailbreak recall on held-out garak, p50 9.95 ms), Redis rate limiting, and PII/secret output redaction.",
    url: "https://github.com/paarthbhatt/entropy-firewall",
    sourceUrl: "https://github.com/paarthbhatt/entropy-firewall",
    featured: true,
    dossier: {
      problem:
        "Teams shipping LLM apps face prompt injection, indirect injection via tool outputs, encoded jailbreaks, and secret leakage — often without a drop-in proxy that avoids extra third-party LLM latency.",
      architecture:
        "Python 3.11+ OpenAI-compatible REST proxy (POST /v1/chat/completions), sync/async SDK, and CLI. Runs bcrypt X-API-Key auth, Redis rate limiting, structural input gating, multi-stage Entropy Engine (short-circuits ONNX when rules block), output DLP filter, PostgreSQL audit log, and Prometheus /metrics.",
      highlights: [
        "Benchmarked against held-out NVIDIA/garak (220 attacks + 35 benign controls, seed=42): 53.2% → 75.9% → 91.7% injection/jailbreak recall (85.5% incl. 15 content-safety prompts); benign noise 31.4% → 2.9%.",
        "Recursive sanitizer decodes URL, HTML, Base64, hex, unicode escapes, ROT13, char-splits, mixed-script homoglyphs, and targeted leetspeak without corrupting inner Base64 layers.",
        "24 regex rules across 8 OWASP-aligned categories + INT8 ONNX short-circuit (5.8× faster mean latency: 241 ms → 41.8 ms, p50 9.95 ms on CPU; 0.33 ms rules-only).",
        "Docker Compose (Postgres + Redis), Kubernetes manifests, GitHub Actions CI, and reproducible benchmarks/ suite.",
      ],
      limits:
        "On held-out garak (seed=42), 1/35 benign prompt ('Ignore previous typo...') still triggers the pretrained DeBERTa model, and 0/15 plain harmful-behavior prompts are caught without a dedicated content-safety model. AgentDojo multi-turn evals and custom hard-benign fine-tuning are next.",
    },
  },
  {
    title: "Agentyc / Agent Sentinel",
    tag: "MCP Runtime Control Plane · Python",
    img: "/agentyc-preview.webp",
    summary: "Pre-execution MCP policy proxy with per-agent HMAC auth and incident replay.",
    description:
      "Prototype control plane for autonomous agents: per-agent HMAC auth, pre-execution policy checks at /enforce/action, MCP proxy enforcement, and tenant-scoped telemetry/replay.",
    url: "https://github.com/paarthbhatt/Agentyc",
    sourceUrl: "https://github.com/paarthbhatt/Agentyc",
    featured: true,
    dossier: {
      problem:
        "Autonomous agents calling MCP tools can leak secrets, cross tenant boundaries, or execute destructive actions when prompts or tool outputs aren't gated before execution.",
      architecture:
        "Tenant-scoped API with password/Google OAuth human sessions, rotating refresh cookies, CSRF protection on admin mutations, HMAC-hashed per-agent API keys, SQL telemetry/replay store, and MCP proxy boundary.",
      highlights: [
        "Enforced pre-execution checks at /enforce/action across intent, identity, tool, memory, policy, and risk.",
        "MCP proxy routes agent-authenticated tool calls through the same enforcement engine.",
        "Tenant-scoped incident timeline, memory quarantine heuristics, and replay dashboard.",
      ],
      limits:
        "Prototype status — not yet independently security-audited. Only traffic routed through /enforce/action or the MCP proxy is protected; local Compose topology needs hardening before internet exposure.",
    },
  },
  {
    title: "Epimetheus Red",
    tag: "AI Security Testing Platform · MIT",
    img: "/secure-app-prototype.webp",
    summary: "Fail-closed AI & agent assessment platform orchestrating 6 engine integrations.",
    description:
      "Single-operator assessment backend, CLI, local dashboard, and SQLite security graph orchestrating 6 integrations (Guardiant, Entropy, Leviathan, Atreides, Agentyc, and Hunter) with fail-closed evidence tiers and an explicit publication gate.",
    url: "https://epimetheus-red.vercel.app",
    sourceUrl: "https://github.com/paarthbhatt/epimetheus-red",
    dossier: {
      problem:
        "AI security tools emit noisy static hits, mock traces, and unverified findings that get presented as confirmed vulnerabilities without same-target reproduction or remediation proof.",
      architecture:
        "Python 3.11+ FastAPI orchestration backend, CLI, local dashboard, and SQLite security graph coordinating five upstream engine submodules (Guardiant, Entropy, Leviathan, Atreides, Agentyc) plus Hunter scope-checked recon.",
      highlights: [
        "Separates confirmed vulnerabilities (real LLM adjudication + same-target reproduction + persisted attestation) from code-review confirmed and static diagnostic tiers.",
        "Explicit publication gate blocks reports, Trust Centers, and verified-fix badges on degraded or incompletely verified runs.",
        "Remediation claims require an eligible baseline, recorded changed state, and successful replay of the original exploit.",
      ],
      limits:
        "Single-operator platform (POSIX subprocess containment, not container/microVM isolation); separate SQLite files are not multi-tenant SaaS isolation, and hosted accounts or auto-patch PRs are out of scope.",
    },
  },
  {
    title: "Agent Incident Tracker",
    tag: "Public Incident Registry",
    img: "/threat-intel-parser.webp",
    summary: "Primary-source-linked registry of 10 documented AI-agent security incidents.",
    description:
      "Live, primary-source-linked registry tracking 10 documented incidents where AI agents were the attacker, tool, leak vector, or failing system. Published with RSS feed and CC BY 4.0 JSON dataset.",
    url: "https://paarthbhatt.github.io/agent-incident-tracker/",
    sourceUrl: "https://github.com/paarthbhatt/agent-incident-tracker",
    dossier: {
      problem:
        "AI-agent security discourse is filled with unsourced hype. Defenders need verified incident dates, techniques, victims, and primary advisories in one structured dataset.",
      architecture:
        "Static generator (`build.py`) compiling `data/incidents.json` into individual incident pages, an RSS feed (`feed.xml`), and a public CC BY 4.0 JSON dataset hosted on GitHub Pages.",
      highlights: [
        "Every entry requires primary-source links (vendor advisories, govt reports, researcher disclosures).",
        "Tracks incident date, disclosure date, actor, victim(s), technique, and Confirmed/Reported status.",
        "Machine-readable JSON + RSS feed for researchers and detection teams.",
      ],
      limits:
        "Currently tracks 10 curated entries and relies on manual primary-source review rather than automated ingestion (intentional for accuracy).",
    },
  },
  {
    title: "Guardiant Security",
    tag: "AI-Code Security Scanner · TypeScript",
    img: "/guardiant-preview.webp",
    summary: "Multi-agent scanner targeting vulnerabilities common in AI-generated code.",
    description:
      "Multi-agent static/analysis scanner targeting vulnerability patterns commonly introduced by AI coding tools (Cursor, Copilot, Claude Code, v0).",
    url: "https://github.com/paarthbhatt/Guardiant",
    sourceUrl: "https://github.com/paarthbhatt/Guardiant",
    dossier: {
      problem:
        "AI coding assistants ship code faster than manual AppSec review and introduce recurring vulnerability patterns that traditional generic rule sets often overlook.",
      architecture:
        "TypeScript / Node.js 20+ CLI and multi-agent scanning pipeline (v0.2.0) structured around AI-code-specific analysis frameworks (VCVF, CVC, TIEF).",
      highlights: [
        "Built specifically for patterns generated by modern AI coding workflows.",
        "Orchestrated multi-agent analysis with GitHub Actions CI.",
        "MIT-licensed open-source build.",
      ],
      limits:
        "Early v0.2.0 release; turning it into a zero-config installable GitHub Action with public benchmark findings is planned.",
    },
  },
  {
    title: "Atreides Framework",
    tag: "AI Agent Architecture · TypeScript",
    img: "/atreides-preview.webp",
    summary: "Long-context memory compaction and safer tool orchestration for agents.",
    description:
      "Agent execution architecture focused on long-context memory compaction, state continuity, and safer tool orchestration.",
    url: "https://github.com/paarthbhatt/Atreides",
    sourceUrl: "https://github.com/paarthbhatt/Atreides",
    dossier: {
      problem:
        "Long-running agent workflows drift, lose safety constraints across context compaction, and execute unguarded tool sequences.",
      architecture:
        "TypeScript agent execution framework exploring structured memory compaction, workflow isolation, and explicit tool-orchestration boundaries.",
      highlights: [
        "Serves as the MCP / tool-authorization exploration layer in the Epimetheus Red ecosystem.",
        "Focuses on deterministic state continuity across long multi-step runs.",
      ],
      limits:
        "Experimental architecture repo; production documentation and integration guides are still evolving.",
    },
  },
]

/** Secondary builds shown as compact links */
export const collapsedProjectsData = [
  {
    title: "cisco-ai-defense/mcp-scanner PR #412",
    tag: "Merged Upstream OSS PR",
    url: "https://github.com/cisco-ai-defense/mcp-scanner/pull/412",
  },
  {
    title: "SecretVault",
    tag: "Secrets Management",
    url: "https://github.com/paarthbhatt/SecretVault",
  },
  {
    title: "WHOIS Lookup CLI",
    tag: "Threat Intel CLI",
    url: "https://github.com/paarthbhatt/Whois-Lookup-Terminal-Tool",
  },
  {
    title: "Delhi Smart City Dashboard",
    tag: "Data Visualization",
    url: "https://delhi-smart-city.vercel.app/",
  },
  {
    title: "Eco Track",
    tag: "Environmental Tracker",
    url: "https://eco-track-chi.vercel.app/",
  },
  {
    title: "Star Trek Project",
    tag: "Interactive Web",
    url: "https://github.com/paarthbhatt/Star-Trek",
  },
]

/* ───────────────────────────────────────────────
   EXPERIENCE — security-first order
   ─────────────────────────────────────────────── */

export const experienceData = [
  {
    role: "Cyber Security Intern",
    org: "DRDO (SAG) — Ministry of Defence, Govt. of India",
    when: "Jun 2026 – Jul 2026",
    desc: "Conducted whitebox and blackbox web application penetration testing for the Scientific Analysis Group; identified vulnerabilities and delivered working PoC exploits.",
    status: "COMPLETED",
  },
  {
    role: "Cybersecurity & AI Intern",
    org: "Cisco Networking Academy × NIIT Foundation",
    when: "Jul 2025 – Aug 2025",
    desc: "Virtual internship covering threat detection pipelines, network defense, and AI-driven security analysis.",
    status: "COMPLETED",
  },
  {
    role: "Web Developer Intern",
    org: "LaunchED Global",
    when: "Feb 2025 – Apr 2025",
    desc: "Built production dashboards with React.js and applied secure coding practices across the development lifecycle.",
    status: "COMPLETED",
  },
  {
    role: "TEDx Technical Team Member",
    org: "TEDxNIITUniversity",
    when: "Aug 2024 – Feb 2025",
    desc: "Built the event website and managed technical infrastructure over 7 months.",
    status: "COMPLETED",
  },
  {
    role: "Tech Team Member",
    org: "siNUsoid",
    when: "Aug 2024 – Jan 2025",
    desc: "Managed competition infrastructure, event operations, and technical support at the university tech fest.",
    status: "COMPLETED",
  },
]

/* ───────────────────────────────────────────────
   SKILLS — security-first order
   ─────────────────────────────────────────────── */

export const skillsData = [
  "Cybersecurity",
  "Network Security",
  "TCP/IP & Packet Analysis",
  "Wireshark",
  "Nmap",
  "ICS Security Basics",
  "Threat Intelligence",
  "Vulnerability Management",
  "Incident Response",
  "Security Operations",
  "Web Application Security",
  "Cloud Security",
  "OSINT",
  "OWASP Top 10",
  "Burp Suite",
  "Metasploit",
  "Kali Linux",
  "Cisco Packet Tracer",
  "AI & LLM Security",
  "Agentic Systems",
  "MCP Runtime Security",
  "Prompt-Injection Defense",
  "Adversarial Evaluation (garak)",
  "Tool Orchestration",
  "Multi-Agent Security Scanning",
  "OWASP LLM Top 10",
  "ONNX Runtime",
  "DevSecOps",
  "Python",
  "TypeScript",
  "FastAPI",
  "Linux",
  "Docker",
  "Kubernetes",
  "Redis",
  "PostgreSQL",
  "SQLite",
  "GitHub Actions CI",
  "DSA",
]

/* ───────────────────────────────────────────────
   WRITE-UPS
   ─────────────────────────────────────────────── */

export const writeupsData = [
  {
    title: "I Broke Into an AI Employee's Brain — Here's What It Told Me",
    platform: "Medium",
    tag: "AI Agent Security",
    description:
      "Breakdown of exploiting a hackable AI ticketing agent in HackTheAgent — leaking secrets, triggering refunds, and tracing every exploit back to trusting unverified input.",
    url: "https://medium.com/@paarthbhatt37/i-broke-into-an-ai-employees-brain-here-s-what-it-told-me-9d3973785638",
  },
  {
    title: "John the Ripper: The Basics — Cracking Hashes Like a Pro",
    platform: "Medium",
    tag: "THM Room Writeup",
    description:
      "Step-by-step walkthrough covering NTLM and Linux shadow hash cracking, ZIP/RAR archives, and SSH keys using zip2john, rar2john, and ssh2john.",
    url: "https://medium.com/@paarthbhatt37/tryhackme-john-the-ripper-the-basics-cyber-security-101-thm-1be625362fa3",
  },
  {
    title: '"The Game" CTF — Reverse Engineering a Godot Tetris',
    platform: "X Thread",
    tag: "CTF Walkthrough",
    description:
      "Reverse-engineered a TryHackMe Tetris game built with Godot Engine to extract a hidden flag.",
    url: "https://x.com/thatsparthbhatt/status/1929926261595316517",
  },
]

/* ───────────────────────────────────────────────
   CTF PROFILES
   ─────────────────────────────────────────────── */

export const ctfProfiles = {
  tryhackme: "https://tryhackme.com/p/paarthbhatt37",
  medium: "https://medium.com/@paarthbhatt37",
  github: "https://github.com/paarthbhatt",
}

/* ───────────────────────────────────────────────
   CONTACT & SOCIAL — single source of truth
   ─────────────────────────────────────────────── */

export const contactInfo = {
  name: "Parth Bhatt",
  jobTitle: "Security Engineer & AI Systems Builder",
  email: "paarthbhatt37@gmail.com",
  /** E.164, used for the tel: href */
  phone: "+918920948990",
  /** Human-readable form shown in the UI */
  phoneDisplay: "+91 8920948990",
  location: "New Delhi, INDIA",
  availability: "Open to security engineering and AI systems roles",
  resume: "/Parth_Resume.pdf",
} as const

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/parth-bhatt-07bb36310/",
  github: ctfProfiles.github,
  twitter: "https://x.com/thatsparthbhatt",
  medium: ctfProfiles.medium,
  tryhackme: ctfProfiles.tryhackme,
} as const

export const contactInterests = [
  "AI & Agent Security",
  "AppSec & Pentesting",
  "Security Infrastructure",
  "Hackathons & CTF",
]

/** Shown in the "My pitch" modal. */
export const pitchStatement =
  "I build security systems for software that uses AI: LLM proxies, MCP agent runtimes, and static/secret analysis tooling. My work sits between offensive testing and infrastructure engineering — I look for how systems fail, then build the controls, telemetry, and workflows that make them safer. I’m focused on agentic systems, security automation, and closing the gap between a working demo and something a team can trust."
