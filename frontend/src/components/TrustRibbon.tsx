import React from "react";

export default function TrustRibbon(){
  const items = ["Private", "Explainable", "Non-diagnostic", "Not legal advice"];
  return (
    <div className="bg-indigo-600 text-white">
      <div className="max-w-6xl mx-auto px-4 py-2 text-center text-sm flex flex-wrap gap-4 justify-center">
        {items.map(i => <span key={i} className="opacity-90">{i}</span>)}
      </div>
    </div>
  );
}
