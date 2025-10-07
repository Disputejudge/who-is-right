import React from "react";

const qa = [
  { q: "Can you read my SMS directly?", a: "No. Export or copy your chat to .txt/.pdf and upload. Web apps cannot read SMS without your explicit export." },
  { q: "How are speakers labeled?", a: "SMS/iMessage by phone number; Facebook by screen name; WhatsApp by contact names; others auto-detected." },
  { q: "Is this legal or clinical advice?", a: "No. Outputs are heuristic and non-diagnostic. Use your judgment and consult professionals when needed." },
  { q: "Do my chats stay private?", a: "Yes. Files are analyzed for your session; you can export and delete cases." },
];

export default function FAQ(){
  return (
    <section id="faq" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">FAQ</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-4">
          {qa.map(item => (
            <div key={item.q} className="border rounded-2xl p-5 bg-slate-50">
              <div className="font-medium text-slate-900">{item.q}</div>
              <div className="text-sm text-slate-600 mt-1">{item.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
