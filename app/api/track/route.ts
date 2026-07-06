import { NextRequest, NextResponse } from 'next/server'
import { logScan } from '@/lib/track'
import { trackLimiter, getClientIp } from '@/lib/rate-limit'

// First-party QR-scan logging endpoint. Called by <ScanTracker /> whenever a
// visitor lands with a utm_source. Ported from OwnItWithAlex.com, adapted to
// this site's shared Upstash rate limiter (no-ops until Redis env vars exist).

// Optional string field, capped so garbage can't be stuffed into the log table.
function optionalString(value: unknown, maxLen: number): string | null {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  return trimmed === '' ? null : trimmed.slice(0, maxLen)
}

export async function POST(request: NextRequest) {
  // ── Origin check (localhost allowed in dev only) ────────────────────────
  const ALLOWED_ORIGINS = [
    'https://aquaholicspb.com',
    'https://www.aquaholicspb.com',
    ...(process.env.NODE_ENV === 'development' ? ['http://localhost:3000'] : []),
  ]
  const origin = request.headers.get('origin') ?? ''
  const referer = request.headers.get('referer') ?? ''
  const fromAllowedOrigin =
    ALLOWED_ORIGINS.some((o) => origin === o) ||
    ALLOWED_ORIGINS.some((o) => referer.startsWith(o + '/'))

  if (!fromAllowedOrigin) {
    return NextResponse.json({ ok: false, error: 'Forbidden.' }, { status: 403 })
  }

  // ── Rate limiting (IP-based, shared Redis when configured) ──────────────
  const ip = getClientIp(request)
  const { success } = await trackLimiter.limit(ip)
  if (!success) {
    return NextResponse.json({ ok: false, error: 'Too many requests.' }, { status: 429 })
  }

  const body = await request.json().catch(() => ({}) as Record<string, unknown>)

  // ── Validate source — required, string, max 50 chars ────────────────────
  if (typeof body.source !== 'string' || body.source.trim() === '' || body.source.length > 50) {
    return NextResponse.json({ ok: false, error: 'Invalid source.' }, { status: 422 })
  }

  await logScan({
    source: body.source.trim(),
    medium: optionalString(body.medium, 50),
    campaign: optionalString(body.campaign, 100),
    path: optionalString(body.path, 200),
    referrer: optionalString(body.referrer, 500),
    user_agent: request.headers.get('user-agent'),
    ip,
  })

  return NextResponse.json({ ok: true })
}
