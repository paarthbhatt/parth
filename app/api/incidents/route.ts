import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function GET() {
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), 8000)
  try {
    const res = await fetch('https://paarthbhatt.github.io/agent-incident-tracker/incidents.json', {
      headers: { Accept: 'application/json', 'User-Agent': 'parthbhatt-portfolio' },
      cache: 'no-store',
      signal: ac.signal,
    }).finally(() => clearTimeout(timer))
    if (!res.ok) {
      return NextResponse.json({ error: 'Upstream unavailable' }, { status: 502 })
    }
    const data = await res.json()
    const list = Array.isArray(data?.incidents) ? data.incidents : Array.isArray(data) ? data : null
    if (!list || list.length === 0) {
      return NextResponse.json({ error: 'Empty feed' }, { status: 502 })
    }
    const sorted = [...list].sort((a, b) =>
      String(b.disclosure_date || b.date || '').localeCompare(String(a.disclosure_date || a.date || ''))
    )
    const top = sorted[0]
    return NextResponse.json(
      {
        count: list.length,
        latestTitle: String(top?.title || top?.name || 'Latest documented agent incident'),
        latestDate: String(top?.disclosure_date || top?.date || 'Primary source'),
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    )
  } catch {
    return NextResponse.json({ error: 'Failed to fetch incident tracker' }, { status: 502 })
  }
}
