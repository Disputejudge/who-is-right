import React, { useRef, useState } from "react";
import type { AnalysisResponse } from "../lib/types";

function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent); }
function isAndroid() { return /Android/.test(navigator.userAgent); }

export default function ImportPanel({ onResult }:{ onResult: (r: AnalysisResponse)=>void }){
  const inputRef = useRef<HTMLInputElement>(null);
  const [geo, setGeo] = useState('');

  async function analyzeText(text: string) {
    const res = await fetch((window as any).__API__ + "/analyze-text", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, geo })
    });
    const data = await res.json();
    onResult(data);
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>){
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    await analyzeText(text);
    e.target.value = "";
  }

  const smsLink = isIOS() ? "sms:&body=" : (isAndroid() ? "sms:" : undefined);

  return (
    <section id="import" className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6 items-start">
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <h2 className="text-xl font-semibold">Bring your messages</h2>
          <p className="text-sm text-slate-600 mt-1">
            Choose one: open your messaging app and export the chat, import a WhatsApp export (.txt), or upload any text file.
          </p>
          <div className="mt-4 grid gap-3">
            {smsLink && (
              <a href={smsLink} className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-black w-fit">
                Open Messages app
              </a>
            )}
            <button onClick={()=>inputRef.current?.click()} className="px-4 py-2 rounded-xl border hover:bg-slate-50 w-fit">
              Upload chat file (.txt)
            </button>
            <input ref={inputRef} type="file" accept=".txt,text/plain" className="hidden" onChange={handleFile}/>
            <div className="text-xs text-slate-500">
              <div><b>WhatsApp:</b> Chat → More → Export chat → Without media → Save .txt → Upload it here.</div>
              <div><b>iMessage:</b> Copy/Paste conversation into a text file and upload.</div>
              <div><b>Android SMS:</b> Use your SMS app’s export/share if available, or copy/paste.</div>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <input value={geo} onChange={e=>setGeo(e.target.value)} className="border rounded-xl p-2 text-sm" placeholder="ZIP or City, State (optional)" />
            <span className="text-xs text-slate-500">Improves local resources</span>
          </div>
        </div>
        <div className="bg-white border rounded-2xl p-5 shadow-sm">
          <h3 className="font-medium">Heads up</h3>
          <ul className="list-disc pl-5 mt-2 text-sm text-slate-700 space-y-1">
            <li>On the web, apps cannot read your SMS automatically. Export or paste the chat.</li>
            <li>We auto-detect formats like <code>Name: message</code> (WhatsApp) or <code>A: message</code>.</li>
            <li>Data stays local by default; you can export the report and delete your case.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
