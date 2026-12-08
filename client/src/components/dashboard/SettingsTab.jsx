import React from "react";

export function SettingsTab({ project }) {
  return (
    <div className="bg-white rounded-xl border border-[#e4e1e6] p-6 max-w-2xl space-y-4">
      <h2 className="text-lg font-display font-bold text-[#1b1b1e]">Project Settings</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <span className="text-[#737686] block mb-1">Project Name</span>
          <span className="font-semibold text-[#1b1b1e]">{project.name}</span>
        </div>
        <div>
          <span className="text-[#737686] block mb-1">Project ID</span>
          <span className="font-mono text-[#2563eb]">{project.id}</span>
        </div>
        <div>
          <span className="text-[#737686] block mb-1">Target SDK</span>
          <span className="font-semibold text-[#1b1b1e]">{project.framework}</span>
        </div>
        <div>
          <span className="text-[#737686] block mb-1">Database Adapter</span>
          <span className="font-semibold text-[#1b1b1e]">{project.adapter}</span>
        </div>
      </div>
    </div>
  );
}