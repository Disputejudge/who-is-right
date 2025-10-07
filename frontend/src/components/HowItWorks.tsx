import React from "react";

const steps = [
  { n: 1, t: "Import", d: "Upload .txt or .pdf chat exports; choose platform or auto-detect." },
  { n: 2, t: "Analyze", d: "We parse speakers by phone/screen name and score evidence, EQ, and fallacies." },
  { n: 3, t: "Verdict", d: "Get a clear, explainable verdict with confidence and conduct metrics." },
  { n: 4, t: "Next steps", d: "See local resources and de-escalation guidance." },
];

export default function HowItWorks(){
  return (
    <section id="how" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">How it works</h2>
        <div className="mt-8 grid md:grid-cols-4 gap-4">
          {steps.map(s => (
            <div key={s.n} className="rounded-2xl border bg-white p-5">
              <div className="h-8 w-8 rounded-full bg-indigo-600 text-white grid place-items-center font-semibold">{s.n}</div>
              <div className="font-medium mt-3">{s.t}</div>
              <div className="text-sm text-slate-600 mt-1">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
