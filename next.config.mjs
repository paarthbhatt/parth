/** @type {import('next').NextConfig} */

/**
 * Security headers applied to every route.
 *
 * Content-Security-Policy is generated per request in `middleware.ts` with a
 * cryptographic nonce so `script-src` no longer needs `'unsafe-inline'`.
 * No `Access-Control-Allow-Origin` header is set here so HTML responses stay
 * same-origin by default.
 */

/** A portfolio site needs none of these device APIs. */
const permissionsPolicy = [
  'accelerometer=()',
  'autoplay=()',
  'camera=()',
  'display-capture=()',
  'encrypted-media=()',
  'fullscreen=(self)',
  'geolocation=()',
  'gyroscope=()',
  'magnetometer=()',
  'microphone=()',
  'midi=()',
  'payment=()',
  'usb=()',
  'xr-spatial-tracking=()',
].join(', ')

const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Card art renders at ~400px wide (3-col grid), the portrait at ~160px.
    imageSizes: [64, 128, 160, 256, 384],
    deviceSizes: [640, 750, 828, 1080, 1200],
    minimumCacheTTL: 31536000,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          // Explicitly off: the legacy XSS auditor is deprecated and its
          // filtering introduced its own vulnerabilities. CSP replaces it.
          {
            key: 'X-XSS-Protection',
            value: '0',
          },
          // Superseded by CSP frame-ancestors, kept for legacy browsers.
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: permissionsPolicy,
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'same-origin',
          },
        ],
      },
    ]
  },
}

export default nextConfig
