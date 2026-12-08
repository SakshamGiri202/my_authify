import React, { useState } from "react";

const AUTH_MODES = ["Sign In", "Sign Up", "Magic", "API Key"];

export function LiveSandbox() {
  const [authMode, setAuthMode] = useState("Sign In");
  const [email, setEmail] = useState("alex@developer.io");
  const [password, setPassword] = useState("••••••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState("idle");
  const [sessionLabel, setSessionLabel] = useState("Session Active: SHA-256 Validated");
  const [claimSub, setClaimSub] = useState("usr_9f8a4e21b7c");
  const [claimIat, setClaimIat] = useState(1741549200);
  const [highlightClaims, setHighlightClaims] = useState(false);

  const handleAuthenticate = (e) => {
    e?.preventDefault();
    if (status === "verifying") return;

    setStatus("verifying");
    setSessionLabel("Negotiating cryptographic key exchange...");

    setTimeout(() => {
      const nextSub = `usr_${Math.random().toString(36).substring(2, 9)}`;
      setClaimSub(nextSub);
      setClaimIat(Math.floor(Date.now() / 1000));
      setHighlightClaims(true);
      setTimeout(() => setHighlightClaims(false), 1200);

      setStatus("authenticated");
      setSessionLabel(`Session Active: ${nextSub} Validated`);
      setTimeout(() => setStatus("idle"), 2400);
    }, 650);
  };

  return (
    <section className="mt-28" id="demo">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-3">
          <span className="material-symbols-outlined text-xs">tune</span>
          <span>INTERACTIVE SANDBOX</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1b1b1e] tracking-tight">
          Experience Developer Auth in Real-Time
        </h2>
        <p className="text-[#434655] text-sm sm:text-base mt-2.5 max-w-xl mx-auto leading-relaxed">
          Test live authentication flows, reactive session state updates, cryptographic claim
          verification, and token rotation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
        {/* Left Auth Card */}
        <div className="lg:col-span-6 glass-card interactive-card rounded-xl p-6 sm:p-8 border border-[#c3c6d7] shadow-xl">
          <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#e4e1e6]">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#007d55] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#007d55]" />
              </span>
              <span className="text-xs font-mono text-[#006242] font-medium">{sessionLabel}</span>
            </div>
            <span className="text-[11px] font-mono text-[#737686]">Expires in 7d</span>
          </div>

          <div className="grid grid-cols-4 gap-1 p-1 bg-[#f0edf1] rounded-lg border border-[#e4e1e6] mb-6 text-center text-xs">
            {AUTH_MODES.map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setAuthMode(mode)}
                className={`py-1.5 rounded-md transition-all ${
                  authMode === mode
                    ? "bg-[#2563eb] text-white font-semibold shadow-sm"
                    : "text-[#434655] hover:text-[#1b1b1e]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>

          <div className="space-y-2 mb-6">
            <button
              type="button"
              onClick={() => handleAuthenticate()}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#f6f2f7] border border-[#c3c6d7] flex items-center justify-center gap-3 text-xs font-medium text-[#1b1b1e] transition-all"
            >
              <span>Continue with GitHub</span>
            </button>
            <button
              type="button"
              onClick={() => handleAuthenticate()}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#f6f2f7] border border-[#c3c6d7] flex items-center justify-center gap-3 text-xs font-medium text-[#1b1b1e] transition-all"
            >
              <span>Continue with Google</span>
            </button>
          </div>

          <div className="relative flex items-center justify-center mb-6">
            <div className="border-t border-[#e4e1e6] w-full" />
            <span className="bg-white px-3 text-[10px] text-[#737686] uppercase tracking-widest">
              or email
            </span>
            <div className="border-t border-[#e4e1e6] w-full" />
          </div>

          <form className="space-y-4" onSubmit={handleAuthenticate}>
            <div>
              <label className="block text-xs font-medium mb-1.5">Developer Email</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#fbf8fc] border border-[#c3c6d7] rounded-lg px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
                <span className="material-symbols-outlined absolute right-3 top-2.5 text-base text-[#737686] pointer-events-none">
                  alternate_email
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium">Password</label>
                <a className="text-[11px] text-[#2563eb] hover:underline font-medium" href="#demo">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#fbf8fc] border border-[#c3c6d7] rounded-lg px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="material-symbols-outlined absolute right-3 top-2.5 text-base text-[#737686] hover:text-[#1b1b1e]"
                >
                  {showPassword ? "visibility_off" : "visibility"}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "verifying"}
              className="shimmer-btn w-full py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs tracking-wide shadow-md shadow-[#2563eb]/25 transition-all flex items-center justify-center gap-2"
            >
              <span
                className={`material-symbols-outlined text-sm ${
                  status === "verifying" ? "animate-spin" : ""
                }`}
              >
                {status === "verifying"
                  ? "progress_activity"
                  : status === "authenticated"
                  ? "check_circle"
                  : "lock_open"}
              </span>
              <span>
                {status === "verifying"
                  ? "Verifying Handshake..."
                  : status === "authenticated"
                  ? "Authenticated (0.4ms)"
                  : "Authenticate Session"}
              </span>
            </button>
          </form>

          <p className="text-[11px] text-center text-[#737686] mt-4">
            By signing in, you agree to our{" "}
            <a className="text-[#2563eb] hover:underline" href="#features">
              Security Protocols
            </a>
            .
          </p>
        </div>

        {/* Right Column: Highlights + 3 Mini Cards + Claims Inspector */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6 lg:pl-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-3.5">
              <span className="material-symbols-outlined text-xs">sync_alt</span>
              <span>CLIENT &amp; SERVER STATE HYDRATION</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1b1b1e] leading-snug">
              Zero-latency Auth with Automatic State Synchronization
            </h3>
            <p className="text-[#434655] text-sm mt-3 leading-relaxed">
              MyAuthify seamlessly bridges client-side single-page applications and edge gateways.
              Tokens are verified cryptographically in microsecond roundtrips with sliding
              expiration cookies and hardware-backed safeguards.
            </p>
          </div>

          {/* 3 Mini Feature Callout Cards */}
          <div className="space-y-3.5">
            <div className="glass-card p-4 rounded-xl border border-[#e4e1e6] flex items-start gap-3.5 hover:border-[#2563eb]/40 transition-all hover:translate-x-1">
              <div className="w-8 h-8 rounded-lg bg-[#dbe1ff] border border-[#b4c5ff] flex items-center justify-center text-[#2563eb] flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg">bolt</span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-display font-semibold text-[#1b1b1e]">
                  Deterministic Session Hydration
                </h4>
                <p className="text-xs text-[#434655] mt-1 leading-relaxed">
                  Pre-validated sessions cached in Redis for sub-millisecond route guards and SSR
                  safety.
                </p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-[#e4e1e6] flex items-start gap-3.5 hover:border-[#007d55]/40 transition-all hover:translate-x-1">
              <div className="w-8 h-8 rounded-lg bg-[#6ffbbe]/40 border border-[#4edea3] flex items-center justify-center text-[#006242] flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg">fingerprint</span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-display font-semibold text-[#1b1b1e]">
                  Multi-Tenant OAuth &amp; OIDC
                </h4>
                <p className="text-xs text-[#434655] mt-1 leading-relaxed">
                  One-click Google &amp; GitHub identity linking with automatic credential
                  deduplication.
                </p>
              </div>
            </div>

            <div className="glass-card p-4 rounded-xl border border-[#e4e1e6] flex items-start gap-3.5 hover:border-[#fd761a]/40 transition-all hover:translate-x-1">
              <div className="w-8 h-8 rounded-lg bg-[#ffdbca] border border-[#ffb690] flex items-center justify-center text-[#9d4300] flex-shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-lg">verified_user</span>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-display font-semibold text-[#1b1b1e]">
                  Cryptographic Audit Trails
                </h4>
                <p className="text-xs text-[#434655] mt-1 leading-relaxed">
                  Real-time session fingerprinting, CSRF verification, and RBAC permission checks on
                  every handshake.
                </p>
              </div>
            </div>
          </div>

          {/* Decoded Session Claims Snippet */}
          <div
            className={`rounded-xl overflow-hidden border bg-[#0f172a] shadow-lg transition-all ${
              highlightClaims ? "ring-2 ring-[#007d55]/50 border-[#007d55]" : "border-[#c3c6d7]"
            }`}
          >
            <div className="bg-[#1e293b] px-3.5 py-2.5 border-b border-slate-700/80 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-300 text-[11px]">
                <span className="material-symbols-outlined text-sm text-sky-400">token</span>
                <span>Decoded Session Claims (Payload)</span>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-700/70 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> verified
              </span>
            </div>
            <div className="p-3.5 bg-[#0f172a] font-mono text-xs text-slate-100 leading-relaxed">
              <pre>
                <code>
                  {JSON.stringify(
                    {
                      sub: claimSub,
                      role: "developer",
                      tier: "enterprise",
                      mfa: true,
                      issued_at: claimIat,
                      scope: ["read:auth", "write:keys"],
                    },
                    null,
                    2
                  )}
                </code>
              </pre>
            </div>
          </div>

          <div className="pt-1">
            <a
              className="inline-flex items-center gap-2 text-[#2563eb] hover:text-[#004ac6] font-semibold text-xs tracking-wide transition-colors group"
              href="#sdk"
            >
              <span>Explore React &amp; Type-Safe Auth Hooks</span>
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1.5 transition-transform">
                arrow_forward
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}