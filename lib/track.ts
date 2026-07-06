// First-party QR-scan logging to Supabase via the REST API.
// No SDK dependency — works on Node and Edge runtimes.
// Safe no-op if env vars are not set (won't break builds/deploys).
//
// Ported from OwnItWithAlex.com; table renamed card_scans → qr_scans.
// Schema lives in docs/supabase_qr_scans.sql.

export type ScanEvent = {
  source?: string | null
  medium?: string | null
  campaign?: string | null
  path?: string | null
  referrer?: string | null
  user_agent?: string | null
  ip?: string | null
}

export async function logScan(e: ScanEvent): Promise<void> {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return // not configured yet — silently skip

  try {
    await fetch(`${url}/rest/v1/qr_scans`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        source: e.source ?? null,
        medium: e.medium ?? null,
        campaign: e.campaign ?? null,
        path: e.path ?? null,
        referrer: e.referrer ?? null,
        user_agent: e.user_agent ?? null,
        ip: e.ip ?? null,
      }),
    })
  } catch {
    // never let analytics break a request
  }
}

export type ScanRow = { created_at: string; source: string | null; path: string | null }

// Server-side read of recent scans (service-role key bypasses RLS).
export async function getScans(daysBack = 30): Promise<ScanRow[]> {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return []

  const since = new Date(Date.now() - daysBack * 86_400_000).toISOString()
  const q =
    `${url}/rest/v1/qr_scans?select=created_at,source,path` +
    `&created_at=gte.${encodeURIComponent(since)}&order=created_at.asc`

  try {
    const r = await fetch(q, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: 'no-store',
    })
    if (!r.ok) return []
    return (await r.json()) as ScanRow[]
  } catch {
    return []
  }
}

// Wipes every row from qr_scans. PostgREST refuses unfiltered DELETE, so we
// pass `id=not.is.null` as a match-all filter. Service-role key bypasses RLS.
export async function resetScans(): Promise<{ ok: boolean; deleted: number | null }> {
  const url = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return { ok: false, deleted: null }

  try {
    const r = await fetch(`${url}/rest/v1/qr_scans?id=not.is.null`, {
      method: 'DELETE',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        Prefer: 'return=minimal,count=exact',
      },
    })
    if (!r.ok) return { ok: false, deleted: null }
    const range = r.headers.get('content-range')
    const deleted = range ? Number(range.split('/').pop()) : null
    return { ok: true, deleted: Number.isFinite(deleted) ? deleted : null }
  } catch {
    return { ok: false, deleted: null }
  }
}
