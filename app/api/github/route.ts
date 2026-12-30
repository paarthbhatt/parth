import { NextResponse } from 'next/server'

const GITHUB_USERNAME = 'paarthbhatt'

export const dynamic = 'force-dynamic'

export type ContributionDay = {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

export type LanguageStat = {
  name: string
  count: number
  percent: number
}

export type RecentRepo = {
  name: string
  pushed_at: string
  html_url: string
  language: string | null
  stargazers_count: number
}

export type GitHubPayload = {
  username: string
  profileUrl: string
  publicRepos: number
  followers: number
  following: number
  totalStars: number
  totalForks: number
  totalContributions: number
  currentStreak: number
  longestStreak: number
  activeDays: number
  peakDay: { date: string; count: number } | null
  topLanguages: LanguageStat[]
  recentRepos: RecentRepo[]
  contributions: ContributionDay[]
  source: 'graphql' | 'public' | 'partial'
  updatedAt: string
}

type GhUserResponse = {
  public_repos?: number
  followers?: number
  following?: number
  html_url?: string
}

type GhRepoResponse = {
  name?: string
  fork?: boolean
  stargazers_count?: number
  forks_count?: number
  language?: string | null
  pushed_at?: string
  html_url?: string
}

type JogruberResponse = {
  total?: Record<string, number>
  contributions?: Array<{ date: string; count: number; level: number }>
}

function clampLevel(level: number, count: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0) return 0
  if (level >= 4) return 4
  if (level === 3) return 3
  if (level === 2) return 2
  return 1
}

function computeStreaks(days: ContributionDay[]) {
  let longest = 0
  let run = 0
  let activeDays = 0
  let peakDay: { date: string; count: number } | null = null

  for (const d of days) {
    if (d.count > 0) {
      run += 1
      activeDays += 1
      if (run > longest) longest = run
      if (!peakDay || d.count > peakDay.count) {
        peakDay = { date: d.date, count: d.count }
      }
    } else {
      run = 0
    }
  }

  // Current streak walks backwards from the latest day; tolerate today having 0 commits yet.
  let current = 0
  let idx = days.length - 1
  if (idx >= 0 && days[idx].count === 0) {
    idx -= 1
  }
  while (idx >= 0 && days[idx].count > 0) {
    current += 1
    idx -= 1
  }

  return { currentStreak: current, longestStreak: longest, activeDays, peakDay }
}

async function fetchJson<T>(url: string, headers: Record<string, string>): Promise<T | null> {
  const ac = new AbortController()
  const timer = setTimeout(() => ac.abort(), 8000)
  try {
    const res = await fetch(url, {
      headers,
      cache: 'no-store',
      signal: ac.signal,
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

async function fetchGraphQLContributions(token: string): Promise<{ total: number; days: ContributionDay[] } | null> {
  try {
    const query = `query($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
      }
    }`
    const ac = new AbortController()
    const timer = setTimeout(() => ac.abort(), 8000)
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'parthbhatt-portfolio',
      },
      body: JSON.stringify({ query, variables: { login: GITHUB_USERNAME } }),
      cache: 'no-store',
      signal: ac.signal,
    }).finally(() => clearTimeout(timer))
    if (!res.ok) return null
    const json = (await res.json()) as {
      data?: {
        user?: {
          contributionsCollection?: {
            contributionCalendar?: {
              totalContributions?: number
              weeks?: Array<{
                contributionDays?: Array<{
                  date: string
                  contributionCount: number
                  contributionLevel: string
                }>
              }>
            }
          }
        }
      }
    }
    const cal = json.data?.user?.contributionsCollection?.contributionCalendar
    if (!cal?.weeks) return null

    const levelMap: Record<string, 0 | 1 | 2 | 3 | 4> = {
      NONE: 0,
      FIRST_QUARTILE: 1,
      SECOND_QUARTILE: 2,
      THIRD_QUARTILE: 3,
      FOURTH_QUARTILE: 4,
    }

    const days: ContributionDay[] = cal.weeks.flatMap((w) =>
      (w.contributionDays ?? []).map((d) => ({
        date: d.date,
        count: d.contributionCount,
        level: levelMap[d.contributionLevel] ?? clampLevel(1, d.contributionCount),
      }))
    )

    return {
      total: cal.totalContributions ?? days.reduce((sum, d) => sum + d.count, 0),
      days,
    }
  } catch {
    return null
  }
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN
  const ghHeaders: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'parthbhatt-portfolio',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }

  const [user, repos, gqlCal] = await Promise.all([
    fetchJson<GhUserResponse>(`https://api.github.com/users/${GITHUB_USERNAME}`, ghHeaders),
    fetchJson<GhRepoResponse[]>(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`,
      ghHeaders
    ),
    token ? fetchGraphQLContributions(token) : Promise.resolve(null),
  ])

  let contributions: ContributionDay[] = gqlCal?.days ?? []
  let totalContributions = gqlCal?.total ?? 0
  let source: GitHubPayload['source'] = gqlCal ? 'graphql' : 'public'

  if (!gqlCal) {
    const publicCal = await fetchJson<JogruberResponse>(
      `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`,
      { 'User-Agent': 'parthbhatt-portfolio', Accept: 'application/json' }
    )
    if (publicCal?.contributions && Array.isArray(publicCal.contributions)) {
      contributions = publicCal.contributions
        .map((d) => ({
          date: String(d.date),
          count: Number(d.count) || 0,
          level: clampLevel(Number(d.level) || 0, Number(d.count) || 0),
        }))
        .sort((a, b) => a.date.localeCompare(b.date))
      totalContributions =
        typeof publicCal.total?.lastYear === 'number'
          ? publicCal.total.lastYear
          : contributions.reduce((sum, d) => sum + d.count, 0)
    }
  }

  if (!user && !repos && contributions.length === 0) {
    return NextResponse.json(
      { error: 'GitHub telemetry temporarily unavailable' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } }
    )
  }

  if (!user || !repos || contributions.length === 0) {
    source = 'partial'
  }

  const repoList = Array.isArray(repos) ? repos : []
  const ownRepos = repoList.filter((r) => !r.fork)

  const totalStars = ownRepos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0)
  const totalForks = ownRepos.reduce((sum, r) => sum + (Number(r.forks_count) || 0), 0)

  const langCounts = new Map<string, number>()
  for (const r of ownRepos) {
    if (!r.language) continue
    langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1)
  }
  const totalLangRepos = Array.from(langCounts.values()).reduce((sum, n) => sum + n, 0)
  const topLanguages: LanguageStat[] = Array.from(langCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      percent: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
    }))

  const recentRepos: RecentRepo[] = repoList.slice(0, 4).map((r) => ({
    name: String(r.name ?? ''),
    pushed_at: String(r.pushed_at ?? ''),
    html_url: String(r.html_url ?? `https://github.com/${GITHUB_USERNAME}`),
    language: r.language ? String(r.language) : null,
    stargazers_count: Number(r.stargazers_count) || 0,
  })).filter((r) => r.name.length > 0)

  const streaks = computeStreaks(contributions)

  const payload: GitHubPayload = {
    username: GITHUB_USERNAME,
    profileUrl: user?.html_url ?? `https://github.com/${GITHUB_USERNAME}`,
    publicRepos: user?.public_repos ?? ownRepos.length,
    followers: user?.followers ?? 0,
    following: user?.following ?? 0,
    totalStars,
    totalForks,
    totalContributions,
    currentStreak: streaks.currentStreak,
    longestStreak: streaks.longestStreak,
    activeDays: streaks.activeDays,
    peakDay: streaks.peakDay,
    topLanguages,
    recentRepos,
    contributions,
    source,
    updatedAt: new Date().toISOString(),
  }

  return NextResponse.json(payload, {
    headers: {
      'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=86400',
    },
  })
}
