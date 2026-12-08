import React, { useState } from "react";
import "../../src/App"

const SDK_SNIPPETS = {
  react: {
    label: "React",
    filename: "myauthify-client.js",
    code: `import { createAuthClient } from "@myauthify/react";

// 1. Initialize type-safe client
export const authClient = createAuthClient({
  baseURL: "http://localhost:4000/api/auth",
  credentials: "include" // Sends HttpOnly session cookies
});

// 2. Sign in & inspect reactive session state
await authClient.signIn.email({ email, password });
const { data: session } = authClient.useSession();`,
  },
  next: {
    label: "Next.js",
    filename: "middleware.js",
    code: `import { authMiddleware } from "@myauthify/nextjs/server";

// Edge & Node route protection with Redis session lookup
export default authMiddleware({
  publicRoutes: ["/", "/login", "/api/health"],
  onRevokedSession: () => Response.redirect("/login?reason=revoked")
});

export const config = { matcher: ["/dashboard/:path*"] };`,
  },
  express: {
    label: "Express SDK",
    filename: "server.js",
    code: `import express from "express";
import { requireSession, requireRole } from "@myauthify/express";

const app = express();

// RBAC & session-protected route
app.delete(
  "/api/v1/users/:id",
  requireSession(),
  requireRole(["admin"]),
  (req, res) => res.json({ deleted: true, actor: req.user.id })
);`,
  },
  curl: {
    label: "cURL",
    filename: "terminal.sh",
    code: `# Authenticate and receive HttpOnly session cookie + CSRF token
curl -i -X POST http://localhost:4000/api/auth/sign-in \\
  -H "Content-Type: application/json" \\
  -d '{ "email": "alex@developer.io", "password": "StrongPassword123!" }'`,
  },
};

const INITIAL_SESSIONS = [
  {
    id: "sess_1",
    device: "Chrome on Linux (Omarchy)",
    icon: "laptop_mac",
    ip: "127.0.0.1",
    location: "Bengaluru, IN",
    fingerprint: "fp_892b9fae...",
    statusText: "Active just now",
    clientType: "HttpOnly Cookie",
    isCurrent: true,
    revoked: false,
  },
  {
    id: "sess_2",
    device: "Pixel Mobile Browser",
    icon: "smartphone",
    ip: "172.56.21.8",
    location: "Bengaluru, IN",
    fingerprint: "fp_410a82ec...",
    statusText: "Last seen 24m ago",
    clientType: "Mobile Client",
    isCurrent: false,
    revoked: false,
  },
  {
    id: "sess_3",
    device: "CLI Integration Runner",
    icon: "terminal",
    ip: "::1 localhost",
    location: "Local Container",
    fingerprint: "fp_cli_9901f...",
    statusText: "Last seen 2h ago",
    clientType: "OAuth 2.0 Grant",
    isCurrent: false,
    revoked: false,
  },
];

const INITIAL_API_KEYS = [
  {
    id: "key_1",
    label: "Production Backend",
    prefix: "authify_live_9f8a4e...",
    scopes: "auth:read, auth:write",
    scopeStyle: "bg-[#dbe1ff]/60 text-[#003ea8] border-[#b4c5ff]",
    created: "2 days ago",
    revoked: false,
  },
  {
    id: "key_2",
    label: "Staging Webhook",
    prefix: "authify_test_3b11cd...",
    scopes: "webhooks:dispatch",
    scopeStyle: "bg-[#f0edf1] text-[#434655] border-[#c3c6d7]",
    created: "1 week ago",
    revoked: false,
  },
  {
    id: "key_3",
    label: "Admin Audit Service",
    prefix: "authify_live_aa8100...",
    scopes: "sessions:revoke",
    scopeStyle: "bg-[#ffdbca]/70 text-[#783200] border-[#ffb690]",
    created: "Aug 18, 2026",
    revoked: false,
  },
];

const FEATURE_CARDS = [
  {
    title: "HttpOnly Cookie Sessions",
    description:
      "Stateful session storage with instant revocation, sliding expiration, and zero localStorage XSS exposure.",
    icon: "devices_fold",
    iconWrapperClass: "bg-[#dbe1ff] border-[#b4c5ff] text-[#2563eb]",
    hoverBorderClass: "hover:border-[#2563eb]/50",
    hoverTitleClass: "group-hover:text-[#2563eb]",
  },
  {
    title: "RBAC & Permission Layer",
    description:
      "Granular role-based access control middleware paired with Redis rate limiting and strict CSRF/CORS headers.",
    icon: "vpn_key",
    iconWrapperClass: "bg-[#6ffbbe]/40 border-[#4edea3] text-[#006242]",
    hoverBorderClass: "hover:border-[#007d55]/50",
    hoverTitleClass: "group-hover:text-[#006242]",
  },
  {
    title: "Type-Safe Client SDK",
    description:
      "End-to-end client SDK (authClient.signIn()) with Zod schema validation and reactive session hooks.",
    icon: "data_object",
    iconWrapperClass: "bg-[#ffdbca] border-[#ffb690] text-[#9d4300]",
    hoverBorderClass: "hover:border-[#fd761a]/50",
    hoverTitleClass: "group-hover:text-[#9d4300]",
  },
  {
    title: "Argon2id Password Hashing",
    description:
      "Memory-hard Argon2id hashing alongside verified email confirmation and password reset token workflows.",
    icon: "shield_lock",
    iconWrapperClass: "bg-[#ffdbca] border-[#ffb690] text-[#9d4300]",
    hoverBorderClass: "hover:border-[#fd761a]/50",
    hoverTitleClass: "group-hover:text-[#9d4300]",
  },
  {
    title: "OAuth 2.0 & OIDC Plugins",
    description:
      "Drop-in Google and GitHub provider integrations with automatic account linking and state verification.",
    icon: "fingerprint",
    iconWrapperClass: "bg-[#6ffbbe]/40 border-[#4edea3] text-[#006242]",
    hoverBorderClass: "hover:border-[#007d55]/50",
    hoverTitleClass: "group-hover:text-[#006242]",
  },
  {
    title: "Drizzle ORM & Indexed Migrations",
    description:
      "PostgreSQL migration pipeline for local and production with indexed foreign keys on high-traffic fields.",
    icon: "cloud_sync",
    iconWrapperClass: "bg-[#f0edf1] border-[#c3c6d7] text-[#1b1b1e]",
    hoverBorderClass: "hover:border-[#2563eb]/50",
    hoverTitleClass: "group-hover:text-[#2563eb]",
  },
];

const AUTH_MODES = ["Sign In", "Sign Up", "Magic", "API Key"];

export default function LandingPage() {
  // SDK Terminal & Copy States
  const [activeTab, setActiveTab] = useState("react");
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedHeroCmd, setCopiedHeroCmd] = useState(false);
  const [copiedCtaCmd, setCopiedCtaCmd] = useState(false);

  // Interactive Sandbox States
  const [authMode, setAuthMode] = useState("Sign In");
  const [email, setEmail] = useState("alex@developer.io");
  const [password, setPassword] = useState("••••••••••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [authStatus, setAuthStatus] = useState("idle");
  const [sessionLabel, setSessionLabel] = useState("Session Active: HttpOnly Cookie Validated");
  const [claimSub, setClaimSub] = useState("usr_9f8a4e21b7c");
  const [claimIat, setClaimIat] = useState(1741549200);
  const [highlightClaims, setHighlightClaims] = useState(false);

  // Developer Console States
  const [consoleTab, setConsoleTab] = useState("sessions");
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [apiKeys, setApiKeys] = useState(INITIAL_API_KEYS);
  const [copiedKeyId, setCopiedKeyId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const copyText = (text, setter) => {
    navigator.clipboard?.writeText(text);
    setter(true);
    setTimeout(() => setter(false), 1800);
  };

  const handleAuthenticate = (e) => {
    e?.preventDefault();
    if (authStatus === "verifying") return;

    setAuthStatus("verifying");
    setSessionLabel("Verifying Argon2id hash & issuing HttpOnly session...");

    setTimeout(() => {
      const nextSub = `usr_${Math.random().toString(36).substring(2, 9)}`;
      setClaimSub(nextSub);
      setClaimIat(Math.floor(Date.now() / 1000));
      setHighlightClaims(true);
      setTimeout(() => setHighlightClaims(false), 1200);

      setAuthStatus("authenticated");
      setSessionLabel(`Session Active: ${nextSub} Validated`);
      setTimeout(() => setAuthStatus("idle"), 2400);
    }, 650);
  };

  const revokeSession = (id) => {
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, revoked: true } : s)));
  };

  const copyApiKey = (id, prefix) => {
    navigator.clipboard?.writeText(prefix);
    setCopiedKeyId(id);
    setTimeout(() => setCopiedKeyId(null), 1500);
  };

  const revokeApiKey = (id) => {
    setApiKeys((prev) => prev.map((k) => (k.id === id ? { ...k, revoked: true } : k)));
  };

  const createApiKey = () => {
    const newKey = {
      id: `key_${Date.now()}`,
      label: "Service Credential",
      prefix: `authify_live_${Math.random().toString(36).substring(2, 8)}...`,
      scopes: "auth:read",
      scopeStyle: "bg-[#dbe1ff]/60 text-[#003ea8] border-[#b4c5ff]",
      created: "Just now",
      revoked: false,
    };
    setApiKeys((prev) => [newKey, ...prev]);
  };

  const filteredKeys = apiKeys.filter(
    (k) =>
      k.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.prefix.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-[#2563eb] selection:text-white">
      {/* Ambient Background Glows & Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="glow-orb-1 absolute top-[-15%] left-1/2 -translate-x-1/2 w-[1100px] h-[500px] bg-gradient-to-tr from-[#2563eb]/20 via-[#fd761a]/10 to-[#007d55]/15 blur-[140px] rounded-full" />
        <div className="glow-orb-2 absolute top-[35%] -left-[10%] w-[600px] h-[600px] bg-[#2563eb]/10 blur-[160px] rounded-full" />
        <div className="glow-orb-3 absolute top-[65%] -right-[10%] w-[650px] h-[650px] bg-[#fd761a]/10 blur-[170px] rounded-full" />
        <div className="absolute inset-0 grid-bg opacity-80" />
      </div>

      {/* Top Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-16 px-6 lg:px-12 max-w-7xl mx-auto bg-[#fbf8fc]/85 backdrop-blur-md border-b border-[#e4e1e6]">
        <a
          className="font-display font-extrabold text-xl tracking-tight text-[#1b1b1e] flex items-center gap-2.5 group transition-transform hover:scale-[1.02]"
          href="#"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#2563eb] to-[#004ac6] p-[1px] flex items-center justify-center shadow-md shadow-[#2563eb]/20">
            <div className="w-full h-full bg-white rounded-[7px] flex items-center justify-center">
              <span
                className="material-symbols-outlined text-[#2563eb] text-xl"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                security
              </span>
            </div>
          </div>
          <span>MyAuthify</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#434655]">
          <a className="text-[#2563eb] font-semibold border-b-2 border-[#2563eb] pb-1" href="#features">
            Features
          </a>
          <a className="hover:text-[#1b1b1e] transition-colors" href="#demo">
            Live Sandbox
          </a>
          <a className="hover:text-[#1b1b1e] transition-colors" href="#sdk">
            SDK Docs
          </a>
          <a className="hover:text-[#1b1b1e] transition-colors" href="#console">
            Console
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f6f2f7] text-xs font-medium text-[#1b1b1e] transition-colors"
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
          >
            <span
              className="material-symbols-outlined text-sm text-[#fd761a]"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              star
            </span>
            <span>GitHub</span>
          </a>
          <a
            href="#demo"
            className="shimmer-btn px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs tracking-wide shadow-md shadow-[#2563eb]/25 transition-all flex items-center gap-1.5"
          >
            <span>Launch App</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-6 pt-6 relative">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium border border-[#2563eb]/30 bg-[#dbe1ff]/50 text-[#003ea8]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#007d55] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#007d55]" />
            </span>
            <span className="text-[#1b1b1e]">Powered by Drizzle ORM &amp; PostgreSQL</span>
            <span className="text-[#737686]">|</span>
            <span className="text-[#2563eb] font-semibold">v2.4 Released</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-[#1b1b1e] leading-[1.12]">
            Stop Fighting Auth.
            <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#2563eb] via-[#004ac6] to-[#fd761a]">
              Radically Simple Auth
            </span>{" "}
            for Devs.
          </h1>

          <p className="text-base sm:text-lg text-[#434655] max-w-2xl leading-relaxed">
            HttpOnly cookie sessions, OAuth 2.0/OIDC, RBAC, and Redis rate limiting in 3 lines of
            code. Self-hosted, zero lock-in, 100% type-safe.
          </p>

          <div className="flex flex-col items-center gap-4 pt-2 w-full">
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                className="shimmer-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-sm shadow-lg shadow-[#2563eb]/25 transition-all flex items-center gap-2"
                href="#demo"
              >
                <span>Try Live Sandbox</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </a>
              <a
                className="px-6 py-3 rounded-lg bg-white text-[#1b1b1e] hover:bg-[#f6f2f7] border border-[#c3c6d7] font-display font-medium text-sm transition-all flex items-center gap-2 shadow-sm"
                href="#sdk"
              >
                <span className="material-symbols-outlined text-base text-[#2563eb]">menu_book</span>
                <span>Read SDK Docs</span>
              </a>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#f0edf1] border border-[#c3c6d7] text-xs font-mono text-[#1b1b1e]">
              <span className="text-[#2563eb] font-semibold">$</span>
              <span className="select-all">npm i @myauthify/core</span>
              <button
                type="button"
                onClick={() => copyText("npm i @myauthify/core", setCopiedHeroCmd)}
                className={`material-symbols-outlined text-sm ml-1.5 transition-colors ${
                  copiedHeroCmd ? "text-[#007d55]" : "text-[#434655] hover:text-[#2563eb]"
                }`}
                title="Copy command"
              >
                {copiedHeroCmd ? "check" : "content_copy"}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive SDK Code Sandbox Terminal */}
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
                onClick={() => copyText(SDK_SNIPPETS[activeTab].code, setCopiedCode)}
                className="flex items-center gap-1 text-xs text-slate-300 hover:text-white py-1 px-2.5 rounded bg-slate-800 hover:bg-slate-700"
              >
                <span
                  className={`material-symbols-outlined text-sm ${
                    copiedCode ? "text-emerald-400" : ""
                  }`}
                >
                  {copiedCode ? "check" : "content_copy"}
                </span>
                <span className={`text-[11px] ${copiedCode ? "text-emerald-400 font-medium" : ""}`}>
                  {copiedCode ? "Copied!" : "Copy"}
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

        {/* Interactive Live Auth Sandbox & Claims Inspector */}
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
              Test live authentication flows, reactive session state updates, and RBAC claim payloads.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
            {/* Left Auth Card */}
            <div className="lg:col-span-6 glass-card rounded-xl p-6 sm:p-8 border border-[#c3c6d7] shadow-xl">
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-[#e4e1e6]">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#007d55] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#007d55]" />
                  </span>
                  <span className="text-xs font-mono text-[#006242] font-medium">{sessionLabel}</span>
                </div>
                <span className="text-[11px] font-mono text-[#737686]">TTL 7d</span>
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

              {/* OAuth 2.0 / OIDC Buttons */}
              <div className="space-y-2 mb-6">
                <button
                  type="button"
                  onClick={() => handleAuthenticate()}
                  className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#f6f2f7] border border-[#c3c6d7] flex items-center justify-center gap-3 text-xs font-medium text-[#1b1b1e] transition-all"
                >
                  <span>Continue with GitHub (OAuth 2.0)</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAuthenticate()}
                  className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#f6f2f7] border border-[#c3c6d7] flex items-center justify-center gap-3 text-xs font-medium text-[#1b1b1e] transition-all"
                >
                  <span>Continue with Google (OIDC)</span>
                </button>
              </div>

              <form className="space-y-4" onSubmit={handleAuthenticate}>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Developer Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#fbf8fc] border border-[#c3c6d7] rounded-lg px-3.5 py-2.5 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5">Password (Argon2id)</label>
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
                  disabled={authStatus === "verifying"}
                  className="shimmer-btn w-full py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs tracking-wide shadow-md shadow-[#2563eb]/25 transition-all flex items-center justify-center gap-2"
                >
                  <span
                    className={`material-symbols-outlined text-sm ${
                      authStatus === "verifying" ? "animate-spin" : ""
                    }`}
                  >
                    {authStatus === "verifying"
                      ? "progress_activity"
                      : authStatus === "authenticated"
                      ? "check_circle"
                      : "lock_open"}
                  </span>
                  <span>
                    {authStatus === "verifying"
                      ? "Verifying Handshake..."
                      : authStatus === "authenticated"
                      ? "Authenticated (0.4ms)"
                      : `${authMode} Session`}
                  </span>
                </button>
              </form>
            </div>

            {/* Right Live Claims & Security Inspector */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6 lg:pl-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-3.5">
                  <span className="material-symbols-outlined text-xs">sync_alt</span>
                  <span>CLIENT &amp; SERVER STATE HYDRATION</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1b1b1e] leading-snug">
                  Hardened Session &amp; RBAC Inspection
                </h3>
                <p className="text-[#434655] text-sm mt-3 leading-relaxed">
                  Every login validates input via Zod, checks Redis sliding-window rate limits, and
                  attaches an HttpOnly session cookie with CSRF protection.
                </p>
              </div>

              <div
                className={`rounded-xl overflow-hidden border bg-[#0f172a] shadow-lg transition-all ${
                  highlightClaims ? "ring-2 ring-[#007d55]/50 border-[#007d55]" : "border-[#c3c6d7]"
                }`}
              >
                <div className="bg-[#1e293b] px-3.5 py-2.5 border-b border-slate-700/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-300 text-[11px]">Decoded Session &amp; RBAC Payload</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-700/70 text-[10px] text-emerald-400">
                    verified
                  </span>
                </div>
                <div className="p-4 bg-[#0f172a] font-mono text-xs text-slate-100 leading-relaxed">
                  <pre>
                    <code>
                      {JSON.stringify(
                        {
                          sub: claimSub,
                          email,
                          role: "admin",
                          permissions: ["users:read", "users:write", "sessions:revoke"],
                          cookie: "HttpOnly; Secure; SameSite=Lax",
                          issued_at: claimIat,
                        },
                        null,
                        2
                      )}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Developer Console */}
        <section className="mt-28" id="console">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-2">
                <span>SESSION &amp; RBAC CONSOLE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#1b1b1e]">
                Real-Time Developer Console
              </h2>
              <p className="text-[#434655] text-sm mt-1">
                Revoke active sessions across devices and manage scoped API credentials.
              </p>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-[#f0edf1] rounded-lg border border-[#e4e1e6] text-xs">
              {[
                { id: "sessions", label: `Active Sessions (${sessions.filter((s) => !s.revoked).length})`, icon: "devices" },
                { id: "keys", label: `API Keys (${apiKeys.filter((k) => !k.revoked).length})`, icon: "key" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setConsoleTab(tab.id)}
                  className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all ${
                    consoleTab === tab.id
                      ? "bg-[#2563eb] text-white font-medium shadow-sm"
                      : "text-[#434655] hover:text-[#1b1b1e]"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active Sessions Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {sessions.map((session) => (
              <div
                key={session.id}
                className={`glass-card interactive-card rounded-xl p-6 border flex flex-col justify-between ${
                  session.isCurrent ? "border-[#2563eb]/40" : "border-[#e4e1e6]"
                } ${session.revoked ? "opacity-45 pointer-events-none" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`material-symbols-outlined text-xl ${
                          session.isCurrent ? "text-[#2563eb]" : "text-[#434655]"
                        }`}
                      >
                        {session.icon}
                      </span>
                      <span className="text-sm font-display font-semibold">{session.device}</span>
                    </div>

                    {session.isCurrent ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#6ffbbe]/40 border border-[#4edea3] text-[10px] font-mono text-[#005236] font-medium">
                        Current
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => revokeSession(session.id)}
                        className="px-2.5 py-0.5 rounded bg-[#ffdad6] hover:bg-[#ba1a1a]/15 border border-[#ba1a1a]/30 text-[11px] text-[#93000a] font-medium"
                      >
                        {session.revoked ? "Revoked" : "Revoke"}
                      </button>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs font-mono text-[#434655]">
                    <div className="flex justify-between">
                      <span className="text-[#737686]">IP:</span>
                      <span className="text-[#1b1b1e] font-medium">{session.ip}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#737686]">Location:</span>
                      <span className="text-[#1b1b1e] font-medium">{session.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#737686]">Session:</span>
                      <span className="text-[#2563eb]">{session.fingerprint}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-[#e4e1e6] flex justify-between text-[11px]">
                  <span className="text-[#737686]">{session.statusText}</span>
                  <span className="text-[#737686] font-mono">{session.clientType}</span>
                </div>
              </div>
            ))}
          </div>

          {/* API Keys Table */}
          <div className="glass-card rounded-xl overflow-hidden border border-[#c3c6d7]">
            <div className="p-4 sm:p-5 bg-[#f6f2f7] border-b border-[#e4e1e6] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[#2563eb] text-lg">vpn_key</span>
                <h3 className="text-sm font-display font-semibold">Scoped API Credentials</h3>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tokens..."
                  className="w-full sm:w-56 bg-white text-xs rounded-lg px-3 py-1.5 border border-[#c3c6d7] focus:outline-none focus:ring-1 focus:ring-[#2563eb]"
                />
                <button
                  type="button"
                  onClick={createApiKey}
                  className="shimmer-btn px-3 py-1.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white text-xs font-semibold flex items-center gap-1 flex-shrink-0"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  <span>Create Key</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-[#e4e1e6] bg-[#fbf8fc] text-[#434655] text-[11px]">
                    <th className="py-3 px-4 font-semibold uppercase">Key Label</th>
                    <th className="py-3 px-4 font-semibold uppercase">Token Prefix</th>
                    <th className="py-3 px-4 font-semibold uppercase">Scopes</th>
                    <th className="py-3 px-4 font-semibold uppercase">Created</th>
                    <th className="py-3 px-4 font-semibold uppercase text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e4e1e6] font-mono">
                  {filteredKeys.map((item) => (
                    <tr key={item.id} className={item.revoked ? "opacity-40" : "hover:bg-[#f6f2f7]"}>
                      <td className="py-3.5 px-4 font-sans font-medium">{item.label}</td>
                      <td className="py-3.5 px-4 text-[#2563eb]">{item.prefix}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[11px] border ${item.scopeStyle}`}>
                          {item.scopes}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-sans text-[#434655]">{item.created}</td>
                      <td className="py-3.5 px-4 text-right space-x-1">
                        <button
                          type="button"
                          onClick={() => copyApiKey(item.id, item.prefix)}
                          className="p-1 text-[#737686] hover:text-[#2563eb]"
                          title="Copy Key"
                        >
                          <span className="material-symbols-outlined text-sm">
                            {copiedKeyId === item.id ? "check" : "content_copy"}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={item.revoked}
                          onClick={() => revokeApiKey(item.id)}
                          className="p-1 text-[#737686] hover:text-[#ba1a1a]"
                          title="Revoke Key"
                        >
                          <span className="material-symbols-outlined text-sm">block</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="mt-28" id="features">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium border border-[#2563eb]/25 bg-[#dbe1ff]/60 text-[#003ea8] mb-2">
              <span>ENGINEERED FOR SECURITY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1b1b1e] mt-1">
              Built For Strict Production Demands
            </h2>
            <p className="text-[#434655] text-sm sm:text-base mt-2">
              Everything you need to authenticate users without sacrificing developer velocity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.title}
                className={`glass-card interactive-card rounded-xl p-6 border border-[#e4e1e6] group ${card.hoverBorderClass}`}
              >
                <div
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center mb-4 transition-all ${card.iconWrapperClass}`}
                >
                  <span className="material-symbols-outlined">{card.icon}</span>
                </div>
                <h3
                  className={`text-base font-display font-semibold text-[#1b1b1e] mb-2 transition-colors ${card.hoverTitleClass}`}
                >
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#434655] leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="mt-28">
          <div className="relative rounded-2xl overflow-hidden p-8 sm:p-12 border border-[#b4c5ff] bg-gradient-to-r from-[#dbe1ff]/60 via-white to-[#ffdbca]/40 text-center max-w-4xl mx-auto shadow-xl interactive-card">
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#1b1b1e] mb-3">
                Ready to ship secure auth in minutes?
              </h2>
              <p className="text-[#434655] text-sm sm:text-base max-w-xl mx-auto mb-6">
                Build scalable, self-hosted, and type-safe authentication with MyAuthify.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#demo"
                  className="shimmer-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-bold text-xs sm:text-sm shadow-lg shadow-[#2563eb]/25 flex items-center gap-2 transition-all"
                >
                  <span>Get Started Now</span>
                  <span className="material-symbols-outlined text-base">rocket_launch</span>
                </a>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#c3c6d7] text-xs font-mono text-[#1b1b1e] shadow-sm">
                  <span className="text-[#2563eb] font-semibold">$</span>
                  <span className="select-all">npm install @myauthify/react</span>
                  <button
                    type="button"
                    onClick={() => copyText("npm install @myauthify/react", setCopiedCtaCmd)}
                    className={`material-symbols-outlined text-sm ml-1 transition-colors ${
                      copiedCtaCmd ? "text-[#007d55]" : "text-[#737686] hover:text-[#2563eb]"
                    }`}
                    title="Copy Command"
                  >
                    {copiedCtaCmd ? "check" : "content_copy"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 bg-[#fbf8fc] border-t border-[#e4e1e6]">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="font-display font-bold text-base text-[#2563eb]">MyAuthify</span>
          <div className="h-4 w-[1px] bg-[#c3c6d7] hidden sm:block" />
          <p className="text-xs text-[#434655]">
            © 2026 MyAuthify. Engineered for security-first developers.
          </p>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-[#434655]">
          <a className="hover:text-[#1b1b1e]" href="#features">
            Security Architecture
          </a>
          <a className="hover:text-[#1b1b1e]" href="#sdk">
            SDK Reference
          </a>
          <a className="text-[#006242] font-medium flex items-center gap-1.5" href="#console">
            <span className="w-2 h-2 rounded-full bg-[#007d55]" />
            <span>System Operational</span>
          </a>
        </div>
      </footer>
    </div>
  );
}