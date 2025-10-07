
import React from 'react'
import type { AnalysisResponse } from '../lib/types'

export default function EvidenceList({ data }: { data: AnalysisResponse | null }) {
  if (!data) return null
  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6 space-y-3">
      <h2 className="text-xl font-semibold">Evidence & Fallacies</h2>
      <ul className="space-y-2">
        {data.evidence.map((e, i)=> (
          <li key={i} className="border rounded-xl p-3">
            <div className="text-xs text-slate-500">Speaker {e.speaker} — Turn {e.turn_index}</div>
            <div className="text-sm">{e.span}</div>
            <div className="text-xs mt-1"><span className="px-2 py-1 rounded bg-indigo-50 text-indigo-700">{e.label}</span></div>
          </li>
        ))}
      </ul>
    </div>
  )
}
