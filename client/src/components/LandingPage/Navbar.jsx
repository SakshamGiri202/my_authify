
export function Navbar({ onLaunchClick, user }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-16 px-6 lg:px-12 max-w-7xl mx-auto bg-[#fbf8fc]/85 backdrop-blur-md border-b border-[#e4e1e6]">
      <a
        className="font-display font-extrabold text-xl tracking-tight text-[#1b1b1e] flex items-center gap-2.5"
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
        <button
          type="button"
          onClick={onLaunchClick}
          className="shimmer-btn px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs tracking-wide shadow-md shadow-[#2563eb]/25 transition-all flex items-center gap-1.5"
        >
          <span>{user ? "Open Console" : "Launch App"}</span>
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
    </nav>
  );
}