import React from "react";
import { SIDEBAR_ITEMS } from '../../data/dashboardData.js';

export function DashboardSidebar({ user, project, activeNav, onSelectNav }) {
  return (
    <aside className="w-60 hidden md:flex flex-col justify-between border-r border-[#e4e1e6] bg-[#f6f2f7]/60 p-4">
      <div className="space-y-5">
        {/* Workspace Info Box */}
        <div className="p-3 rounded-xl bg-white border border-[#e4e1e6] shadow-2xs">
          <div className="text-xs font-display font-bold text-[#1b1b1e] truncate">
            {user?.organization || `${project.name} Inc.`}
          </div>
          <div className="text-[11px] font-mono text-[#737686] mt-0.5">
            us-east-1 • v2.4.1
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-white text-[#2563eb] font-semibold border border-[#e4e1e6] shadow-2xs"
                    : "text-[#434655] hover:text-[#1b1b1e] hover:bg-white/60"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-base ${
                    isActive ? "text-[#2563eb]" : "text-[#737686]"
                  }`}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Edge Status Box */}
      <div className="p-3 rounded-xl bg-[#e7f8f0] border border-[#b6ebd3] flex items-center justify-between text-[11px] font-mono text-[#006242]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#007d55]" />
          <span className="font-medium">Edge Operational</span>
        </div>
        <span className="font-semibold">99.99%</span>
      </div>
    </aside>
  );
}