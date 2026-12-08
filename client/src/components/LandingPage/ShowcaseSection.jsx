import React from "react";

export function ShowcaseSection() {
  return (
    <section className="mt-24" id="showcase">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-3">
          <span className="material-symbols-outlined text-xs">dashboard_customize</span>
          <span>REAL-TIME MULTI-TENANT DASHBOARD</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1b1b1e] tracking-tight">
          Full Visibility Into Every Session &amp; API Key
        </h2>
        <p className="text-[#434655] text-sm sm:text-base mt-2.5 max-w-xl mx-auto leading-relaxed">
          Monitor real-time token latencies, active user devices, failed biometric attempts, and
          revoke compromised keys with a single click.
        </p>
      </div>

      {/* Browser Mockup Frame */}
      <div className="relative max-w-6xl mx-auto interactive-card group">
        <div className="absolute -inset-1 bg-linear-to-r from-[#2563eb]/20 via-[#fd761a]/15 to-[#007d55]/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
        <div className="relative rounded-2xl overflow-hidden border border-[#c3c6d7] bg-white shadow-2xl shadow-[#1b1b1e]/10">
          {/* Browser Topbar */}
          <div className="bg-[#f6f2f7] px-4 py-3 border-b border-[#e4e1e6] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#c3c6d7]" />
              <span className="w-3 h-3 rounded-full bg-[#c3c6d7]" />
              <span className="w-3 h-3 rounded-full bg-[#c3c6d7]" />
              <span className="text-xs font-mono text-[#434655] ml-2">
                myauthify.internal/dashboard/sessions
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-[#006242]">
              <span className="w-2 h-2 rounded-full bg-[#007d55] animate-pulse" />
              <span className="font-medium">99.99% Edge Latency: 4ms</span>
            </div>
          </div>

          {/* Dark Multi-Tenant Dashboard Preview Canvas */}
          <div className="relative bg-[#070b19] p-6 sm:p-10 overflow-hidden min-h-[420px] flex items-center justify-center">
            {/* Ambient Neon Glows */}
            <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/25 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />

            {/* Tilted Isometric Dashboard Grid */}
            <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-4 transform md:-rotate-2 transition-transform duration-500 group-hover:rotate-0">
              {/* Left Sidebar Card */}
              <div className="md:col-span-3 rounded-xl bg-[#0f172a]/90 border border-slate-800 p-4 flex flex-col justify-between text-slate-300 shadow-2xl">
                <div>
                  <div className="flex items-center gap-2 text-white font-display font-bold text-base mb-6">
                    <span className="material-symbols-outlined text-blue-400">security</span>
                    <span>MyAuthify</span>
                  </div>
                  <div className="space-y-2 text-xs font-mono">
                    <div className="px-3 py-2 rounded-lg bg-blue-600/20 border border-blue-500/40 text-blue-300 flex items-center justify-between">
                      <span>Overview</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    </div>
                    <div className="px-3 py-2 rounded-lg text-slate-400">Active Sessions</div>
                    <div className="px-3 py-2 rounded-lg text-slate-400">OAuth 2.0 Providers</div>
                    <div className="px-3 py-2 rounded-lg text-slate-400">RBAC Policies</div>
                    <div className="px-3 py-2 rounded-lg text-slate-400">Redis Rate Limits</div>
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-800 text-[11px] font-mono text-emerald-400 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>Cluster Healthy</span>
                </div>
              </div>

              {/* Center Hero Card */}
              <div className="md:col-span-5 rounded-xl bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-blue-500/30 p-6 shadow-2xl flex flex-col justify-between">
                <div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-500/15 border border-blue-400/30 text-[10px] font-mono text-blue-300">
                    PRODUCTION CLUSTER • POSTGRES + REDIS
                  </span>
                  <h3 className="text-2xl font-display font-bold text-white mt-4">
                    MyAuthify Control Plane
                  </h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                    Real-time session revocation, Argon2id verification metrics, and scoped key
                    telemetry.
                  </p>
                </div>

                <div className="mt-6 rounded-lg bg-[#090d16] border border-slate-800 p-3.5 font-mono text-[11px] text-slate-300 space-y-1">
                  <div className="text-slate-500">// Live Session Handshake</div>
                  <div>
                    <span className="text-sky-400">POST</span> /api/auth/sign-in{" "}
                    <span className="text-emerald-400">200 OK (3.8ms)</span>
                  </div>
                  <div>
                    <span className="text-sky-400">SET-COOKIE</span> sid=HttpOnly; Secure; SameSite=Lax
                  </div>
                </div>
              </div>

              {/* Right Metrics Stack */}
              <div className="md:col-span-4 space-y-4">
                <div className="rounded-xl bg-[#0f172a]/90 border border-slate-800 p-4 shadow-xl">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>ACTIVE SESSIONS</span>
                    <span className="text-emerald-400">+18.4%</span>
                  </div>
                  <div className="text-2xl font-display font-bold text-white mt-1">1,280</div>
                  <div className="mt-3 h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-gradient-to-r from-blue-500 to-emerald-400 rounded-full" />
                  </div>
                </div>

                <div className="rounded-xl bg-[#0f172a]/90 border border-slate-800 p-4 shadow-xl">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono mb-2">
                    <span>TOKEN VERIFICATION</span>
                    <span className="text-blue-400">p99: 4.1ms</span>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5 items-end h-14 pt-2">
                    {[45, 70, 55, 90, 65, 100].map((height, idx) => (
                      <div
                        key={idx}
                        style={{ height: `${height}%` }}
                        className="bg-blue-500/70 rounded-t"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}