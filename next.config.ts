import type { NextConfig } from 'next'

// 'unsafe-inline' in script-src is required: Next.js's App Router hydration relies on
// inline scripts (RSC payload, __next_f pushes) that aren't nonce-tagged unless every
// page opts into dynamic rendering (see next/dist/docs/.../content-security-policy.md).
// 'unsafe-eval' is dropped since neither React nor Next.js use eval() in production.
// The portfolio (roger-portfolio-three.vercel.app) shows Miaustico live inside its MacBook demo.
// frame-ancestors allows only that origin; X-Frame-Options can't express an allow-list, so it is
// dropped and CSP frame-ancestors (which supersedes it in every current browser) does the job.
const FRAME_ANCESTORS = ["'self'", 'https://roger-portfolio-three.vercel.app'].join(' ')

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      `connect-src 'self' ${process.env.NEXT_PUBLIC_SUPABASE_URL ?? ''} wss://*.supabase.co`,
      "font-src 'self'",
      `frame-ancestors ${FRAME_ANCESTORS}`,
    ].join('; '),
  },
  { key: 'X-Content-Type-Options',  value: 'nosniff' },
  { key: 'Referrer-Policy',         value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy',      value: 'camera=(), microphone=(), geolocation=()' },
]

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
}

export default nextConfig
