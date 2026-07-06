'use client'

import { useState, useTransition } from 'react'

// Typed-confirmation reset button. Requires the user to type RESET so a stray
// click or curious visitor can't wipe scan history.
export function ResetScansButton({
  action,
}: {
  action: () => Promise<{ ok: boolean; deleted: number | null }>
}) {
  const [pending, startTransition] = useTransition()
  const [result, setResult] = useState<string | null>(null)

  const onClick = () => {
    const answer = window.prompt("Type RESET to wipe all scan history. This can't be undone.")
    if (answer?.trim().toUpperCase() !== 'RESET') return
    startTransition(async () => {
      const r = await action()
      setResult(r.ok ? `Reset complete (${r.deleted ?? '?'} rows removed).` : 'Reset failed.')
    })
  }

  return (
    <div className="flex items-center gap-3">
      {result && <span className="text-xs text-white/60">{result}</span>}
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        className="rounded-md border border-red-500/30 px-3 py-1 text-xs text-red-300 transition hover:border-red-400/60 hover:bg-red-500/10 disabled:opacity-50"
      >
        {pending ? 'Resetting…' : 'Reset stats'}
      </button>
    </div>
  )
}
