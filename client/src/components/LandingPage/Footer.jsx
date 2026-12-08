import React from "react";

export function Footer() {
  return (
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
  );
}