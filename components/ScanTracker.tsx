'use client'

import { useEffect } from 'react'

// Logs a first-party scan event whenever someone lands with a utm_source
// (e.g. from a QR code on the truck, a flyer, or a business card).
// Dedupes per browser session. Mounted once in app/layout.tsx.
export function ScanTracker() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const source = params.get('utm_source')
      if (!source) return

      const dedupeKey = `scan_${source}_${window.location.pathname}`
      if (sessionStorage.getItem(dedupeKey)) return
      sessionStorage.setItem(dedupeKey, '1')

      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        keepalive: true,
        body: JSON.stringify({
          source,
          medium: params.get('utm_medium'),
          campaign: params.get('utm_campaign'),
          path: window.location.pathname,
          referrer: document.referrer || null,
        }),
      }).catch(() => {})
    } catch {
      /* no-op */
    }
  }, [])

  return null
}
