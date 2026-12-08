import React, { useState } from "react";

export function HeroSection({ onGetStartedClick }) {
  const [copied, setCopied] = useState(false);

  const copyInstallCmd = () => {
    navigator.clipboard?.writeText("npm i @myauthify/core");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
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
          <button
            type="button"
            onClick={onGetStartedClick}
            className="shimmer-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-sm shadow-lg shadow-[#2563eb]/25 transition-all flex items-center gap-2"
          >
            <span>Get Started Free</span>
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </button>
          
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
          onClick={copyInstallCmd}
          className={`material-symbols-outlined text-sm ml-1.5 transition-colors ${copied ? "text-[#007d55]" : "text-[#434655] hover:text-[#2563eb]"
            }`}
          title="Copy command"
        >
          {copied ? "check" : "content_copy"}
        </button>
      </div>
    </div>
    </div >
  );
}