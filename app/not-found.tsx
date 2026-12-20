import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-black to-slate-950 flex items-center justify-center px-6 font-mono text-gray-200">
      <div className="max-w-md w-full rounded-xl border border-cyan-400/35 bg-slate-950/85 p-8 text-center shadow-[0_0_60px_rgba(34,211,238,0.12)]">
        <p className="text-[11px] tracking-[0.26em] text-cyan-400 mb-3">
          {"SIGNAL_LOST // 404"}
        </p>
        <h1 className="text-5xl font-extrabold text-white tracking-tight mb-3">
          404
        </h1>
        <p className="text-sm text-gray-400 leading-relaxed mb-7">
          Nothing exposed here — nice recon though.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg border border-emerald-400/70 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25 text-xs font-semibold tracking-wider transition-colors"
        >
          ← RETURN_TO_BASE
        </Link>
      </div>
    </main>
  )
}
