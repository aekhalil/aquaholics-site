import { revalidatePath } from 'next/cache'
import { getScans, resetScans } from '@/lib/track'
import { ResetScansButton } from '@/components/ResetScansButton'

export const dynamic = 'force-dynamic'
export const revalidate = 0
export const metadata = { title: 'QR Scan Dashboard', robots: { index: false, follow: false } }

async function resetAction() {
  'use server'
  const r = await resetScans()
  revalidatePath('/dashboard')
  return r
}

const dayKey = (d: Date) => d.toISOString().slice(0, 10)

// Map utm_source slugs to friendly channel labels. Add an entry each time a
// new QR code goes into the wild (the key must match utm_source exactly,
// lowercase). Unknown sources display under their raw utm_source value so
// nothing is ever silently dropped.
const CHANNEL_LABELS: Record<string, string> = {
  truck: 'Truck Wrap',
  van: 'Van Sign',
  card: 'Business Card',
  flyer: 'Flyer',
  yardsign: 'Yard Sign',
  banditsign: 'Bandit Sign',
  sticker: 'Tank Sticker',
  magnet: 'Fridge Magnet',
  doorhanger: 'Door Hanger',
  referral: 'Referral Card',
  mailer: 'Mailer',
  event: 'Event / Reef Club',
  shirt: 'Apparel',
  bio: 'Link in Bio',
}

function channelOf(source: string | null): string {
  const s = (source || '').toLowerCase()
  if (!s) return 'Other'
  if (CHANNEL_LABELS[s]) return CHANNEL_LABELS[s]
  // Prefix matching so versioned slugs (flyer_v2, card_back) fold into
  // their parent channel automatically.
  for (const key of Object.keys(CHANNEL_LABELS)) {
    if (s.startsWith(key + '_') || s.startsWith(key + '-')) return CHANNEL_LABELS[key]
  }
  return s
}

// /quote is the money page — track it as its own intent bucket the same way
// the original dashboard split "website" vs "pre-approval".
const intentOf = (path: string | null): 'site' | 'quote' =>
  path?.startsWith('/quote') ? 'quote' : 'site'

export default async function DashboardPage() {
  const configured = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY)
  const rows = await getScans(30)
  const total = rows.length

  // Per-channel breakdown (channel x intent). Seed every planned channel at
  // zero so the whole plan is visible before its first scan; real scans
  // overlay the seeds, and unknown sources still get their own rows.
  type ChannelRow = { channel: string; site: number; quote: number; total: number }
  const byChannel = new Map<string, ChannelRow>()
  for (const label of Object.values(CHANNEL_LABELS)) {
    byChannel.set(label, { channel: label, site: 0, quote: 0, total: 0 })
  }
  let siteTotal = 0
  let quoteTotal = 0
  for (const r of rows) {
    const ch = channelOf(r.source)
    const intent = intentOf(r.path)
    const row = byChannel.get(ch) ?? { channel: ch, site: 0, quote: 0, total: 0 }
    if (intent === 'quote') {
      row.quote++
      quoteTotal++
    } else {
      row.site++
      siteTotal++
    }
    row.total++
    byChannel.set(ch, row)
  }
  // Active channels first by volume; zero-scan channels keep plan order below.
  const channels = Array.from(byChannel.values()).sort((a, b) => b.total - a.total)

  // 30-day stacked chart (site vs quote page, all channels combined)
  const map = new Map<string, { site: number; quote: number }>()
  const days: { key: string; label: string; site: number; quote: number }[] = []
  for (let i = 29; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86_400_000)
    const k = dayKey(d)
    map.set(k, { site: 0, quote: 0 })
    days.push({ key: k, label: `${d.getMonth() + 1}/${d.getDate()}`, site: 0, quote: 0 })
  }
  for (const r of rows) {
    const m = map.get((r.created_at || '').slice(0, 10))
    if (!m) continue
    if (intentOf(r.path) === 'quote') m.quote++
    else m.site++
  }
  for (const d of days) {
    const m = map.get(d.key)!
    d.site = m.site
    d.quote = m.quote
  }
  const max = Math.max(1, ...days.map((d) => d.site + d.quote))

  const Stat = ({ label, value, accent }: { label: string; value: number; accent?: string }) => (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="text-sm uppercase tracking-widest text-white/40">{label}</div>
      <div className={`mt-2 text-4xl font-bold ${accent ?? 'text-white'}`}>
        {value.toLocaleString()}
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-6 pb-12 pt-28 text-white">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="text-2xl font-bold">QR Scan Dashboard</h1>
          <span className="text-sm text-white/40">Last 30 days</span>
        </div>

        {!configured && (
          <p className="mt-6 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-200">
            Supabase is not configured. Set <code>SUPABASE_URL</code> and{' '}
            <code>SUPABASE_SERVICE_ROLE_KEY</code> to see live data.
          </p>
        )}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Stat label="Total scans" value={total} accent="text-cyan-400" />
          <Stat label="Site visits" value={siteTotal} accent="text-cyan-400" />
          <Stat label="Quote page" value={quoteTotal} accent="text-emerald-400" />
        </div>

        {/* Per-channel breakdown */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-4 text-sm uppercase tracking-widest text-white/40">By channel</div>
          {channels.length === 0 ? (
            <p className="text-sm text-white/40">No scans yet. Get some QR codes out there. 🐠</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-white/40">
                  <th className="pb-2 font-medium">Channel</th>
                  <th className="pb-2 text-right font-medium">Site</th>
                  <th className="pb-2 text-right font-medium">Quote page</th>
                  <th className="pb-2 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {channels.map((c) => (
                  <tr key={c.channel} className="border-t border-white/5">
                    <td className="py-2">{c.channel}</td>
                    <td className="py-2 text-right text-cyan-400">{c.site.toLocaleString()}</td>
                    <td className="py-2 text-right text-emerald-400">
                      {c.quote.toLocaleString()}
                    </td>
                    <td className="py-2 text-right font-semibold">{c.total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* 30-day stacked chart */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <div className="mb-4 flex items-center gap-6 text-xs text-white/60">
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-cyan-400" /> Site
            </span>
            <span className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-emerald-400" /> Quote page
            </span>
          </div>
          <div className="flex h-48 items-end gap-[3px]">
            {days.map((d) => {
              const totalDay = d.site + d.quote
              const h = (totalDay / max) * 100
              return (
                <div
                  key={d.key}
                  className="group relative flex flex-1 flex-col justify-end"
                  style={{ height: '100%' }}
                >
                  <div className="flex flex-col-reverse" style={{ height: `${h}%` }}>
                    {d.site > 0 && (
                      <div
                        className="w-full bg-cyan-400"
                        style={{ height: `${(d.site / totalDay) * 100}%` }}
                      />
                    )}
                    {d.quote > 0 && (
                      <div
                        className="w-full bg-emerald-400"
                        style={{ height: `${(d.quote / totalDay) * 100}%` }}
                      />
                    )}
                  </div>
                  <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-[10px] opacity-0 transition group-hover:opacity-100">
                    {d.label}: {totalDay}
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-white/30">
            <span>{days[0]?.label}</span>
            <span>{days[Math.floor(days.length / 2)]?.label}</span>
            <span>{days[days.length - 1]?.label}</span>
          </div>
        </div>

        {/* Danger zone */}
        <div className="mt-10 rounded-2xl border border-red-500/20 bg-red-500/[0.03] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-sm uppercase tracking-widest text-red-300/70">Danger zone</div>
              <p className="mt-1 text-sm text-white/60">
                Wipes every row in qr_scans. This can&apos;t be undone.
              </p>
            </div>
            <ResetScansButton action={resetAction} />
          </div>
        </div>
      </div>
    </div>
  )
}
