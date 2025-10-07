
import React from 'react'

export default function Pricing(){
  const tiers = [
    { name: 'Free', price: '$0', features: ['1 case/mo', '≤10 min audio or ≤1k words', 'Verdict + top 3 insights'] },
    { name: 'Plus', price: '$14.99/mo', features: ['10 cases/mo', 'Full report PDF', 'Trait indicators (opt-in)'] },
    { name: 'Pro', price: '$39.99/mo', features: ['Unlimited* cases', 'JSON export', 'Advanced resources'] },
  ]
  return (
    <div className="bg-white rounded-2xl shadow p-4 md:p-6">
      <h2 className="text-xl font-semibold mb-4">Pricing</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {tiers.map(t=> (
          <div key={t.name} className="border rounded-2xl p-5">
            <div className="text-lg font-semibold">{t.name}</div>
            <div className="text-2xl mt-2">{t.price}</div>
            <ul className="mt-3 text-sm list-disc pl-5 space-y-1">
              {t.features.map((f,i)=>(<li key={i}>{f}</li>))}
            </ul>
            <button className="mt-4 w-full py-2 rounded-xl bg-indigo-600 text-white">Choose</button>
          </div>
        ))}
      </div>
      <p className="text-xs text-slate-500 mt-2">*Fair-use policy applies.</p>
    </div>
  )
}
