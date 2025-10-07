
import React from 'react'
import type { AnalysisResponse } from '../lib/types'

export default function VerdictPanel({ data }: { data: AnalysisResponse | null }) {
  if (!data) return null
  const v = data.verdict
  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6 space-y-3">
      <h2 className="text-xl font-semibold">Verdict</h2>
      <div className="text-sm">{data.summary}</div>
      <div className="p-4 rounded-xl bg-slate-50 border">
        <div className="text-lg font-semibold">{v.winner ? `Speaker ${v.winner} likely correct` : 'Inconclusive'}</div>
        <div className="text-slate-600">Confidence: {(v.confidence*100).toFixed(0)}%</div>
        <ul className="list-disc pl-6 text-slate-700 mt-2">
          {v.rationale.map((r, i)=> <li key={i}>{r}</li>)}
        </ul>
      </div>
      <div className="text-xs text-slate-500">
        {data.disclaimers.map((d,i)=>(<div key={i}>• {d}</div>))}
      </div>
    </div>
  )
}
