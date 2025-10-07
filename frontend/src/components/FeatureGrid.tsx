import React from "react";

const items = [
  { title: "Impartial verdict", desc: "Logic-first scoring with transparent rationale." },
  { title: "EQ analysis", desc: "Empathy, toxicity, fallacies, and repair language." },
  { title: "Platform-aware", desc: "SMS (numbers), Facebook (screen names), WhatsApp (contacts)." },
  { title: "PDF-friendly", desc: "Upload chat exports in .txt or .pdf." },
  { title: "Resources", desc: "Geo-aware counseling & mediation links." },
  { title: "Privacy-first", desc: "Local-first workflow; non-diagnostic outputs." },
];

export default function FeatureGrid(){
  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">What you get</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {items.map((it) => (
            <div key={it.title} className="border rounded-2xl p-5 bg-slate-50">
              <div className="font-medium text-slate-900">{it.title}</div>
              <div className="text-sm text-slate-600 mt-1">{it.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
