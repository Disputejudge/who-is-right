import React from "react";
import logo from "/logo.png"; // put your exported logo at frontend/public/logo.png

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* subtle background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-indigo-50 via-white to-white" />

      <div className="max-w-6xl mx-auto px-4 pt-16 pb-12 grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Brand + Message */}
        <div>
          {/* Brand row */}
          <div className="flex items-center gap-3 mb-5">
            <img
              src={logo}
              alt="DisputeJudge logo"
              className="h-12 w-12 object-contain rounded-md"
            />
            <div className="leading-tight">
              <div className="text-xl font-semibold tracking-tight text-slate-900">
                DisputeJudge
              </div>
              <div className="text-xs text-slate-500">
                The impartial voice in every dispute.
              </div>
            </div>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight text-slate-900">
            Clear, impartial analysis for tough conversations.
          </h1>

          {/* Subhead */}
          <p className="mt-4 text-slate-600 max-w-xl">
            Upload or import message threads. DisputeJudge delivers an
            explainable verdict with evidence highlights, conduct metrics, and a
            non-diagnostic EQ score for each speaker — plus geo-aware resources.
          </p>

          {/* CTAs */}
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#import"
              className="px-5 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Import messages
            </a>
            <a
              href="#pricing"
              className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50"
            >
              Try Free
            </a>
          </div>

          {/* Trust bullets */}
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Explainable verdicts
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Privacy-first
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Non-diagnostic EQ scoring
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Resource-guided next steps
            </li>
          </ul>
        </div>

        {/* Right: Product preview card */}
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <div className="text-sm text-slate-500 mb-2">What you’ll see</div>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-50 border">
              <div className="text-sm font-semibold">Verdict</div>
              <div className="text-sm text-slate-700">
                Speaker A likely correct · <span className="font-medium">78%</span>
              </div>
              <ul className="list-disc pl-5 mt-2 text-sm text-slate-700">
                <li>Higher evidence references (0.60)</li>
                <li>Lower fallacy/toxicity (0.10/0.05)</li>
                <li>Emotional intelligence advantage (0.72)</li>
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Evidence rate", value: 0.6 },
                { label: "Empathy score", value: 0.7 },
                { label: "Fallacy rate", value: 0.1 },
                { label: "Toxicity rate", value: 0.05 },
                { label: "EQ score", value: 0.72 },
              ].map((m) => (
                <div key={m.label}>
                  <div className="text-xs text-slate-600 mb-1">
                    {m.label} — {(m.value * 100).toFixed(0)}%
                  </div>
                  <div className="h-2 w-full bg-slate-200 rounded">
                    <div
                      className="h-2 bg-emerald-500 rounded"
                      style={{ width: `${Math.min(100, Math.max(0, m.value * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="text-xs text-slate-500">
              Demo metrics shown. Upload your conversation to see your own
              results instantly.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
