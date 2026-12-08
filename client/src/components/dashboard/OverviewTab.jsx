import React, { useState } from "react";
import { RECENT_AUTH_EVENTS, getQuickstartSnippets } from "../../data/dashboardData.js";

export function OverviewTab({ project, environment }) {
  const [sdkTab, setSdkTab] = useState(
    ["Next.js", "React", "Express"].includes(project.framework) ? project.framework : "Next.js"
  );
  const [copiedSdk, setCopiedSdk] = useState(false);

  const snippets = getQuickstartSnippets(project);

  const handleCopySdk = () => {
    navigator.clipboard?.writeText(snippets[sdkTab]);
    setCopiedSdk(true);
    setTimeout(() => setCopiedSdk(false), 1800);
  };

  return (
    <>
      {/* Title Header */}
      <div className="mb-7">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#1b1b1e] tracking-tight">
            Project Overview
          </h1>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#dbe1ff]/70 border border-[#b4c5ff] text-[11px] font-mono font-semibold text-[#2563eb]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb]" />
            <span>{environment}</span>
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#434655] mt-1">
          Real-time authentication telemetry and SDK integration for{" "}
          <span className="font-mono text-[#1b1b1e]">{project.slug}</span>.
        </p>
      </div>

      {/* Top 3 KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-[#e4e1e6] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-[#434655] mb-3">
            <span>Active Users</span>
            <span className="material-symbols-outlined text-base text-[#2563eb]">group</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#1b1b1e]">
              14,280
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#6ffbbe]/40 border border-[#4edea3] text-[11px] font-mono font-semibold text-[#006242]">
              +12.4%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#e4e1e6] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-[#434655] mb-3">
            <span>24h Auth Requests</span>
            <span className="material-symbols-outlined text-base text-[#2563eb]">bolt</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#1b1b1e]">
              1.84M
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#dbe1ff]/70 border border-[#b4c5ff] text-[11px] font-mono font-semibold text-[#2563eb]">
              99.99% ok
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#e4e1e6] p-5 shadow-2xs">
          <div className="flex items-center justify-between text-xs text-[#434655] mb-3">
            <span>Avg Edge Latency</span>
            <span className="material-symbols-outlined text-base text-[#007d55]">speed</span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl sm:text-3xl font-display font-extrabold text-[#1b1b1e]">
              18ms
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#f0edf1] border border-[#c3c6d7] text-[11px] font-mono text-[#434655]">
              Global P95
            </span>
          </div>
        </div>
      </div>

      {/* Bottom 2-Column Split: Quickstart SDK + Recent Auth Events */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-xl border border-[#e4e1e6] shadow-2xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#e4e1e6] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#2563eb]">terminal</span>
              <h2 className="text-sm font-display font-bold text-[#1b1b1e]">Quickstart SDK</h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-[#f6f2f7] p-0.5 rounded-lg border border-[#e4e1e6] text-xs font-mono">
                {["Next.js", "React", "Express"].map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSdkTab(tab)}
                    className={`px-2.5 py-1 rounded-md text-[11px] transition-all cursor-pointer ${
                      sdkTab === tab
                        ? "bg-white text-[#2563eb] font-semibold shadow-2xs"
                        : "text-[#434655] hover:text-[#1b1b1e]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleCopySdk}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f6f2f7] text-[11px] font-medium text-[#1b1b1e] transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xs">
                  {copiedSdk ? "check" : "content_copy"}
                </span>
                <span>{copiedSdk ? "Copied" : "Copy"}</span>
              </button>
            </div>
          </div>

          <div className="p-6 bg-[#fbf8fc]/50 font-mono text-xs leading-relaxed overflow-x-auto min-h-65">
            <pre className="text-[#1b1b1e]">
              <code>{snippets[sdkTab]}</code>
            </pre>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-xl border border-[#e4e1e6] shadow-2xs overflow-hidden">
          <div className="px-5 py-3.5 border-b border-[#e4e1e6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base text-[#434655]">history</span>
              <h2 className="text-sm font-display font-bold text-[#1b1b1e]">Recent Auth Events</h2>
            </div>
            <span className="text-[11px] font-mono text-[#737686]">Live</span>
          </div>

          <div className="divide-y divide-[#e4e1e6]">
            {RECENT_AUTH_EVENTS.map((evt) => (
              <div
                key={evt.id}
                className="px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-[#fbf8fc] transition-colors"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#1b1b1e] truncate">{evt.email}</div>
                  <div className="text-[11px] font-mono text-[#737686] mt-0.5">
                    {evt.action} • {evt.region}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold border ${evt.badgeStyle}`}
                  >
                    {evt.method}
                  </span>
                  <span className="text-[11px] font-mono text-[#737686] w-12 text-right">
                    {evt.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}