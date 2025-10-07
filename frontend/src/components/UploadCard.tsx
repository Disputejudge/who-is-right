
import React, { useState } from 'react'
import type { AnalysisResponse } from '../lib/types'

export default function UploadCard({ onResult }:{ onResult: (r: AnalysisResponse)=>void }) {
  const [text, setText] = useState('A: I paid the bill with the receipt yesterday.\nB: What about last month? You never listen.\nA: I\'m sorry about last month; here is the invoice and a bank record.')
  const [geo, setGeo] = useState('')
  const [busy, setBusy] = useState(false)

  async function submitText() {
    setBusy(true)
    const res = await fetch((window as any).__API__ + '/analyze-text', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, geo })
    })
    const data = await res.json()
    setBusy(false)
    onResult(data)
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6 space-y-4">
      <h2 className="text-xl font-semibold">Upload conversation</h2>
      <textarea value={text} onChange={e=>setText(e.target.value)} rows={8}
        className="w-full border rounded-xl p-3 focus:outline-none focus:ring"
        placeholder="Prefix lines like 'A:' and 'B:' if possible" />
      <div className="flex gap-3 items-center">
        <input value={geo} onChange={e=>setGeo(e.target.value)} placeholder="ZIP or City, State (optional)"
               className="flex-1 border rounded-xl p-3" />
        <button onClick={submitText} disabled={busy}
          className="px-5 py-3 rounded-xl bg-indigo-600 text-white disabled:opacity-50">
          {busy ? 'Analyzing…' : 'Analyze Text'}
        </button>
      </div>
      <p className="text-xs text-slate-500">Audio upload arrives later; MVP uses text path for accuracy.</p>
    </div>
  )
}
