import React from "react";
import type { AnalysisResponse, SpeakerId } from "../lib/types";

function Bar({ label, value }:{label:string, value:number}){
  const pct = Math.min(100, Math.max(0, value*100));
  return (
    <div>
      <div className="text-xs text-slate-600 mb-1">{label} — {pct.toFixed(0)}%</div>
      <div className="h-2 w-full bg-slate-200 rounded">
        <div className="h-2 bg-emerald-500 rounded" style={{width: pct+'%'}}/>
      </div>
    </div>
  )
}

export default function ConductHeatmap({ data }: { data: AnalysisResponse | null }){
  if (!data) return null;
  const speakers: SpeakerId[] = ['A','B','C'];
  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6 space-y-4">
      <h2 className="text-xl font-semibold">Conduct & EQ</h2>
      {speakers.map(s=> (
        <div key={s} className="border rounded-2xl p-3">
          <div className="font-medium mb-2">Speaker {s}</div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Bar label="Evidence rate" value={data.conduct.evidence_rate[s] || 0}/>
            <Bar label="Empathy score" value={data.conduct.empathy_score[s] || 0}/>
            <Bar label="Fallacy rate" value={data.conduct.fallacy_rate[s] || 0}/>
            <Bar label="Toxicity rate" value={data.conduct.toxicity_rate[s] || 0}/>
            <Bar label="EQ score" value={data.conduct.eq_score[s] || 0}/>
          </div>
        </div>
      ))}
    </div>
  )
}
