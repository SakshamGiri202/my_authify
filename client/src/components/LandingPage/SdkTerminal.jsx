import React, { useState } from "react";
import { SDK_SNIPPETS } from '../../data/authifyData';

export function SdkTerminal() {
  const [activeTab, setActiveTab] = useState("react");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SDK_SNIPPETS[activeTab].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="mt-14 max-w-5xl mx-auto" id="sdk">
      <div className="rounded-xl overflow-hidden border border-[#c3c6d7] shadow-xl bg-[#0f172a]">
        <div className="bg-[#1e293b] px-4 py-3 border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400/90" />
            <div className="w-3 h-3 rounded-full bg-amber-400/90" />
            <div className="w-3 h-3 rounded-full bg-emerald-400/90" />
            <span className="ml-3 text-xs font-mono text-slate-300">
              {SDK_SNIPPETS[activeTab].filename}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-700 text-xs">
            {Object.keys(SDK_SNIPPETS).map((tabKey) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setActiveTab(tabKey)}
                className={`px-2.5 py-1 rounded text-[11px] transition-all ${
                  activeTab === tabKey
                    ? "bg-[#2563eb] text-white font-medium"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {SDK_SNIPPETS[tabKey].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1 text-xs text-slate-300 hover:text-white py-1 px-2.5 rounded bg-slate-800 hover:bg-slate-700"
          >
            <span
              className={`material-symbols-outlined text-sm ${
                copied ? "text-emerald-400" : ""
              }`}
            >
              {copied ? "check" : "content_copy"}
            </span>
            <span className={`text-[11px] ${copied ? "text-emerald-400 font-medium" : ""}`}>
              {copied ? "Copied!" : "Copy"}
            </span>
          </button>
        </div>

        <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#0f172a]">
          <pre className="text-slate-100">
            <code>{SDK_SNIPPETS[activeTab].code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}