import { NextResponse, type NextRequest } from 'next/server'

/**
 * Generates a per-request CSP nonce and attaches a strict Content-Security-Policy
 * without `'unsafe-inline'` in `script-src`.
 *
 * Next.js App Router reads `Content-Security-Policy` from the forwarded request
 * headers during dynamic SSR and applies the nonce to its own inline hydration
 * scripts automatically. `app/layout.tsx` also reads `x-nonce` for the JSON-LD
 * script tag.
 */
export function middleware(request: NextRequest) {
  const isDev = process.env.NODE_ENV === 'development'
  const nonce = btoa(crypto.randomUUID())

  const csp = [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}'${isDev ? " 'unsafe-eval'" : ''} https://va.vercel-scripts.com`,
    // React renders inline style attributes for dynamic transforms and progress bars.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' blob: data:",
    "font-src 'self'",
    "connect-src 'self' https://*.vercel-insights.com https://*.vercel-analytics.com",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "manifest-src 'self'",
    ...(isDev ? [] : ['upgrade-insecure-requests']),
  ].join('; ')

  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-nonce', nonce)
  requestHeaders.set('Content-Security-Policy', csp)

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })

  response.headers.set('Content-Security-Policy', csp)
  response.headers.delete('Access-Control-Allow-Origin')

  return response
}

export const config = {
  matcher: [
    {
      source: '/((?!api|_next/static|_next/image|favicon\\.svg|favicon\\.ico|apple-touch-icon\\.png|.*\\.(?:webp|png|jpg|jpeg|svg|gif|ico|pdf|txt|xml|json)$).*)',
      missing: [
        { type: 'header', key: 'next-router-prefetch' },
        { type: 'header', key: 'purpose', value: 'prefetch' },
      ],
    },
  ],
}
