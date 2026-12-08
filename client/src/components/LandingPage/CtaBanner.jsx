import React, { useState } from "react";

export function CtaBanner({ onGetStartedClick }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("npm install @myauthify/react");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="mt-28">
      <div className="relative rounded-2xl overflow-hidden p-8 sm:p-12 border border-[#b4c5ff] bg-gradient-to-r from-[#dbe1ff]/60 via-white to-[#ffdbca]/40 text-center max-w-4xl mx-auto shadow-xl interactive-card">
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-[#2563eb]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-[#1b1b1e] mb-3">
            Ready to ship secure auth in minutes?
          </h2>
          <p className="text-[#434655] text-sm sm:text-base max-w-xl mx-auto mb-6">
            Join thousands of developers building scalable, self-hosted, and compliant web
            applications with MyAuthify.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onGetStartedClick}
              className="shimmer-btn px-6 py-3 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-bold text-xs sm:text-sm shadow-lg shadow-[#2563eb]/25 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
            >
              <span>Get Started Now</span>
              <span className="material-symbols-outlined text-base">rocket_launch</span>
            </button>
            <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#c3c6d7] text-xs font-mono text-[#1b1b1e] hover:border-[#2563eb]/50 transition-colors shadow-sm">
              <span className="text-[#2563eb] font-semibold">$</span>
              <span className="select-all">npm install @myauthify/react</span>
              <button
                type="button"
                onClick={handleCopy}
                className={`material-symbols-outlined text-sm ml-1 transition-colors active:scale-90 ${copied ? "text-[#007d55]" : "text-[#737686] hover:text-[#2563eb]"
                  }`}
                title="Copy Command"
              >
                {copied ? "check" : "content_copy"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}