import React from "react";
import logo from "/logo.png";
import StatusBadge from "./StatusBadge";

export default function Navbar(){
  return (
    <header className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
      <div className="max-w-6xl mx-auto h-16 flex items-center justify-between px-4">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="DisputeJudge" className="h-8 w-8" />
          <span className="font-semibold tracking-tight text-slate-900">DisputeJudge</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#features" className="hover:text-indigo-700">Features</a>
          <a href="#how" className="hover:text-indigo-700">How it works</a>
          <a href="#pricing" className="hover:text-indigo-700">Pricing</a>
          <a href="#faq" className="hover:text-indigo-700">FAQ</a>
        </nav>
        <div className="flex items-center gap-4">
          <StatusBadge />
          <a href="#import" className="hidden sm:inline text-sm hover:text-indigo-700">Analyze</a>
          <a href="#pricing" className="text-sm px-4 py-2 rounded-xl bg-indigo-600 text-white hover:bg-indigo-700">
            Get started
          </a>
        </div>
      </div>
    </header>
  );
}
