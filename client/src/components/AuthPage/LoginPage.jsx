import React, { useState } from "react";

export function LoginPage({ onSuccess, onBack }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("eng-lead@organization.io");
  const [password, setPassword] = useState("••••••••••••••••");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Replace this simulated delay with your live backend SDK call:
      // await authClient.signIn.email({ email, password, rememberMe: rememberDevice });
      await new Promise((resolve) => setTimeout(resolve, 600));
      onSuccess({
        email,
        sessionType: rememberDevice ? "7-day HttpOnly Session" : "24h Session",
      });
    } catch (err) {
      setError(err?.message || "Authentication failed. Check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#fbf8fc] text-[#1b1b1e] relative overflow-x-hidden">
      {/* Background Grid */}
      <div className="fixed inset-0 pointer-events-none z-0 grid-bg opacity-80" />

      {/* Top Portal Header */}
      <header className="relative z-10 w-full h-16 px-6 lg:px-10 flex items-center justify-between border-b border-[#e4e1e6] bg-[#fbf8fc]/85 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 font-display font-extrabold text-lg text-[#1b1b1e] hover:opacity-80 transition-opacity"
          >
            <span className="w-7 h-7 rounded-lg bg-[#dbe1ff] border border-[#b4c5ff] flex items-center justify-center text-[#2563eb]">
              <span className="material-symbols-outlined text-base">shield_person</span>
            </span>
            <span>MyAuthify</span>
          </button>
          <span className="px-2 py-0.5 rounded bg-[#dbe1ff]/70 border border-[#b4c5ff] text-[10px] font-mono font-semibold text-[#2563eb] tracking-wider">
            PORTAL v2.8
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e4e1e6] text-[#434655]">
            <span className="w-2 h-2 rounded-full bg-[#007d55]" />
            <span>us-east-1 12ms</span>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 text-[#434655] hover:text-[#1b1b1e] transition-colors"
          >
            <span className="material-symbols-outlined text-sm">menu_book</span>
            <span>Docs</span>
          </button>
        </div>
      </header>

      {/* Centered Auth Card */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-[440px] bg-white rounded-2xl border border-[#e4e1e6] shadow-xl shadow-[#1b1b1e]/5 p-7 sm:p-9">
          {/* Shield Icon Badge */}
          <div className="flex justify-center mb-5">
            <div className="relative w-12 h-12 rounded-xl bg-[#eef3ff] border border-[#dbe1ff] flex items-center justify-center text-[#2563eb]">
              <span className="material-symbols-outlined text-2xl">verified_user</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#007d55] border-2 border-white" />
            </div>
          </div>

          {/* Heading */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-display font-extrabold text-[#1b1b1e] tracking-tight">
              {isSignUp ? "Create your MyAuthify account" : "Welcome back to MyAuthify"}
            </h1>
            <p className="text-xs text-[#434655] mt-1.5">
              Sign in to manage edge tokens, sessions &amp; security meshes
            </p>
          </div>

          {/* OAuth 2.0 & Passkey Buttons */}
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2.5 px-4 rounded-lg bg-[#f3f1f5] hover:bg-[#eae7eb] border border-[#e4e1e6] flex items-center justify-center gap-2.5 text-xs font-semibold text-[#1b1b1e] transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  fillRule="evenodd"
                />
              </svg>
              <span>Continue with GitHub</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2.5 px-4 rounded-lg bg-[#f3f1f5] hover:bg-[#eae7eb] border border-[#e4e1e6] flex items-center justify-center gap-2.5 text-xs font-semibold text-[#1b1b1e] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                  d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.9C6.2 7.3 8.9 5 12 5z"
                  fill="#EA4335"
                />
                <path
                  d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                  fill="#4285F4"
                />
                <path
                  d="M5.3 14.7c-.2-.7-.4-1.5-.4-2.7s.1-2 .4-2.7L1.6 6.4C.6 8.3 0 10.1 0 12s.6 3.7 1.6 5.6l3.7-2.9z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.3-6.7-5.3L1.6 16c1.9 3.8 5.8 7 10.4 7z"
                  fill="#34A853"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              className="w-full py-2.5 px-4 rounded-lg bg-white hover:bg-[#f6f2f7] border border-[#c3c6d7] flex items-center justify-center gap-2 text-xs font-medium text-[#1b1b1e] transition-colors"
            >
              <span className="material-symbols-outlined text-base text-[#2563eb]">passkey</span>
              <span>One-Tap WebAuthn / Passkey</span>
              <span className="ml-1 px-1.5 py-0.5 rounded bg-[#6ffbbe]/40 border border-[#4edea3] text-[9px] font-mono font-semibold text-[#006242]">
                FIDO2
              </span>
            </button>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center my-6">
            <div className="border-t border-[#e4e1e6] w-full" />
            <span className="bg-white px-3 text-[10px] font-mono text-[#737686] text-center leading-tight">
              or continue with developer email
            </span>
            <div className="border-t border-[#e4e1e6] w-full" />
          </div>

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-2.5 rounded-lg bg-[#ffdad6] border border-[#ba1a1a]/30 text-xs text-[#93000a]">
                {error}
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono font-medium text-[#1b1b1e]">
                  Developer Email
                </label>
                <span className="text-[10px] font-mono font-semibold text-[#9d4300]">
                  SSO ready
                </span>
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="eng-lead@organization.io"
                className="w-full rounded-lg border border-[#c3c6d7] bg-[#fbf8fc] px-3.5 py-2.5 text-xs font-mono text-[#1b1b1e] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono font-medium text-[#1b1b1e]">
                  Master Password
                </label>
                <button
                  type="button"
                  onClick={() => alert("Password reset link dispatched via MyAuthify.")}
                  className="text-[11px] font-mono text-[#2563eb] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[#c3c6d7] bg-[#fbf8fc] px-3.5 py-2.5 text-xs font-mono text-[#1b1b1e] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-[#434655] cursor-pointer select-none pt-0.5">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
                className="rounded border-[#c3c6d7] text-[#2563eb] focus:ring-[#2563eb]"
              />
              <span>Remember this device (7-day HttpOnly session)</span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="shimmer-btn w-full py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs sm:text-sm shadow-md shadow-[#2563eb]/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              <span>
                {loading
                  ? "Authenticating..."
                  : isSignUp
                  ? "Create Account & Enter Console →"
                  : "Sign In to Console →"}
              </span>
            </button>
          </form>

          {/* Toggle Sign Up / Sign In */}
          <p className="text-center text-xs text-[#434655] mt-5">
            {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsSignUp((prev) => !prev)}
              className="text-[#2563eb] font-semibold hover:underline"
            >
              {isSignUp ? "Sign in" : "Sign up free"}
            </button>
          </p>

          {/* Compliance Badges */}
          <div className="mt-6 pt-5 border-t border-[#e4e1e6] flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#6ffbbe]/30 border border-[#4edea3] text-[10px] font-mono font-medium text-[#006242]">
              <span className="material-symbols-outlined text-xs">verified</span>
              <span>ARGON2ID VALIDATED</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#dbe1ff]/50 border border-[#b4c5ff] text-[10px] font-mono font-medium text-[#003ea8]">
              <span className="material-symbols-outlined text-xs">shield</span>
              <span>SOC2 TYPE II</span>
            </span>
          </div>
        </div>

        {/* Bottom Enterprise SSO Link */}
        <p className="text-xs text-[#434655] mt-6 text-center">
          Enterprise SAML / Okta custom routing?{" "}
          <button
            type="button"
            onClick={handleSubmit}
            className="text-[#2563eb] underline font-medium hover:text-[#004ac6]"
          >
            Switch to Organization SSO
          </button>
        </p>
      </main>

      {/* Portal Footer */}
      <footer className="relative z-10 w-full py-5 px-6 lg:px-10 border-t border-[#e4e1e6] bg-[#fbf8fc] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#434655]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
          <span className="font-mono">© 2026 MyAuthify Inc.</span>
          <span className="text-[#c3c6d7]">|</span>
          <span>All systems operational. SOC2 Type II Certified.</span>
        </div>
        <div className="flex items-center gap-5">
          <button type="button" onClick={onBack} className="hover:text-[#1b1b1e]">
            Security Architecture
          </button>
          <button type="button" onClick={onBack} className="hover:text-[#1b1b1e]">
            WebAuthn Specs
          </button>
          <button type="button" onClick={onBack} className="hover:text-[#1b1b1e]">
            Privacy Policy
          </button>
          <span className="text-[#006242] font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#007d55]" /> System Status
          </span>
        </div>
      </footer>
    </div>
  );
}