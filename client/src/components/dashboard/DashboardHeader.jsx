import React from "react";

export function DashboardHeader({
  project,
  projects,
  environment,
  onEnvironmentChange,
  onSelectProject,
  onNewProject,
  onBackHome,
  onSignOut,
}) {
  return (
    <header className="h-16 px-5 lg:px-8 border-b border-[#e4e1e6] bg-white flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="flex items-center gap-2.5 font-display font-extrabold text-lg text-[#1b1b1e] hover:opacity-85 cursor-pointer"
        >
          <span className="w-7 h-7 rounded-lg bg-[#dbe1ff] border border-[#b4c5ff] flex items-center justify-center text-[#2563eb]">
            <span className="material-symbols-outlined text-base">shield_person</span>
          </span>
          <span>MyAuthify</span>
        </button>

        {/* Project / Environment Switcher Pill */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#fbf8fc] border border-[#e4e1e6] text-xs font-mono">
          <span className="w-2 h-2 rounded-full bg-[#007d55]" />
          {projects.length > 1 ? (
            <select
              value={project.id}
              onChange={(e) => {
                const found = projects.find((p) => p.id === e.target.value);
                if (found && onSelectProject) onSelectProject(found);
              }}
              className="bg-transparent font-semibold text-[#1b1b1e] focus:outline-none cursor-pointer"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.slug}
                </option>
              ))}
            </select>
          ) : (
            <span className="font-semibold text-[#1b1b1e]">{project.slug}</span>
          )}
          <span className="text-[#737686]">/</span>
          <select
            value={environment}
            onChange={(e) => onEnvironmentChange(e.target.value)}
            className="bg-transparent text-[#434655] focus:outline-none cursor-pointer"
          >
            <option value="Production">production</option>
            <option value="Staging">staging</option>
            <option value="Development">development</option>
          </select>
          <span className="material-symbols-outlined text-xs text-[#737686]">unfold_more</span>
        </div>
      </div>

      {/* Right Header Actions */}
      <div className="flex items-center gap-3">
        {onNewProject && (
          <button
            type="button"
            onClick={onNewProject}
            className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#dbe1ff]/60 border border-[#b4c5ff] text-xs font-semibold text-[#2563eb] hover:bg-[#dbe1ff] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            <span>New Project</span>
          </button>
        )}
        <button
          type="button"
          onClick={onBackHome}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#434655] hover:text-[#1b1b1e] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">menu_book</span>
          <span>Docs</span>
        </button>
        <button
          type="button"
          onClick={onSignOut}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c3c6d7] bg-white hover:bg-[#f6f2f7] text-xs font-medium text-[#1b1b1e] transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-sm">logout</span>
          <span>Sign Out</span>
        </button>
      </div>
    </header>
  );
}