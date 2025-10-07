import React, { useEffect, useState } from "react";
import { getAnonId, fetchStatus } from "../lib/billing";

type Props = { api?: string };

export default function StatusBadge({ api }: Props){
  const endpoint = (window as any).__API__ || api || "";
  const anon = getAnonId();
  const [credits, setCredits] = useState<number | null>(null);
  const [until, setUntil] = useState<number | null>(null);

  async function load(){
    try {
      const s = await fetchStatus(endpoint, anon);
      setCredits(s.credits);
      setUntil(s.unlimited_until);
    } catch (e) {
      // silent fail
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(load, 30000); // refresh every 30s
    return () => clearInterval(id);
  }, []);

  const now = Date.now();
  const unlimitedActive = until ? until * 1000 > now : false;
  const untilStr = unlimitedActive ? new Date((until as number) * 1000).toLocaleString() : "";

  return (
    <div className="flex items-center gap-2">
      {unlimitedActive ? (
        <span title={`Unlimited until ${untilStr}`} className="text-xs px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
          UNLIMITED
        </span>
      ) : (
        <span title="Remaining submissions" className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
          {credits === null ? "…" : `Credits: ${credits}`}
        </span>
      )}
      <a href="#pricing" className="text-xs text-indigo-700 hover:underline">
        {unlimitedActive ? "Extend" : "Top up"}
      </a>
    </div>
  );
}
