import React, { useState } from "react";

const FRAMEWORKS = ["Next.js", "React", "Express", "Astro", "SvelteKit"];
const DATABASE_ADAPTERS = ["Prisma", "Drizzle", "PostgreSQL", "SQLite"];

const INITIAL_PLUGINS = [
  { id: "emailPassword", label: "Email & Password", icon: "mail", enabled: true },
  { id: "githubOauth", label: "GitHub OAuth", icon: "code", enabled: true },
  { id: "passkeys", label: "Passkeys", icon: "passkey", enabled: false },
  { id: "magicLink", label: "Magic Link", icon: "link", enabled: false },
];

export function CreateProjectOnboarding({ user, onProjectCreated, onCancel }) {
  const [projectName, setProjectName] = useState("Acme Web App");
  const [projectSlug, setProjectSlug] = useState("acme-web-app");
  const [slugEditedManually, setSlugEditedManually] = useState(false);
  const [framework, setFramework] = useState("Next.js");
  const [adapter, setAdapter] = useState("Drizzle");
  const [plugins, setPlugins] = useState(INITIAL_PLUGINS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Auto-generate URL-safe slug from Project Name unless manually edited
  const handleNameChange = (e) => {
    const val = e.target.value;
    setProjectName(val);
    if (!slugEditedManually) {
      const autoSlug = val
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
      setProjectSlug(autoSlug);
    }
  };

  const handleSlugChange = (e) => {
    setSlugEditedManually(true);
    setProjectSlug(e.target.value);
  };

  const togglePlugin = (id) => {
    setPlugins((prev) =>
      prev.map((plugin) =>
        plugin.id === id ? { ...plugin, enabled: !plugin.enabled } : plugin
      )
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!projectName.trim() || !projectSlug.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const createdProject = {
        id: `proj_${Math.random().toString(36).substring(2, 9)}`,
        name: projectName.trim(),
        slug: projectSlug.trim(),
        framework,
        adapter,
        plugins: plugins.filter((p) => p.enabled).map((p) => p.label),
        createdAt: new Date().toISOString(),
      };
      setIsSubmitting(false);
      onProjectCreated(createdProject);
    }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8fc] text-[#1b1b1e]">
      {/* Onboarding Topbar */}
      <header className="w-full h-16 px-6 lg:px-10 border-b border-[#e4e1e6] bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-[#dbe1ff] border border-[#b4c5ff] flex items-center justify-center text-[#2563eb]">
            <span className="material-symbols-outlined text-base">shield_person</span>
          </div>
          <span className="font-display font-extrabold text-base tracking-tight text-[#1b1b1e]">
            MyAuthify
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-[#c3c6d7] bg-[#fbf8fc] text-[10px] font-mono font-semibold text-[#434655] tracking-wider">
            ONBOARDING
          </span>
        </div>

        <div className="flex items-center gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="text-xs text-[#434655] hover:text-[#1b1b1e] mr-2"
            >
              Skip for now
            </button>
          )}
          <span className="text-xs font-mono text-[#737686]">Step 1 of 2</span>
          <div className="relative w-8 h-8 rounded-full bg-[#1b1b1e] text-white flex items-center justify-center text-xs font-bold">
            {(user?.email?.[0] || "S").toUpperCase()}
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#007d55] border-2 border-white" />
          </div>
        </div>
      </header>

      {/* Main Centered Setup Form */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-[640px]">
          {/* Eyebrow & Title */}
          <div className="mb-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dbe1ff]/60 border border-[#b4c5ff] text-[10px] font-mono font-semibold text-[#2563eb] tracking-wider mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#007d55]" />
              <span>WORKSPACE SETUP</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold text-[#1b1b1e] tracking-tight">
              Create New Project
            </h1>
            <p className="text-xs sm:text-sm text-[#434655] mt-1.5">
              Configure your authentication instance, database adapter, and core plugins.
            </p>
          </div>

          {/* Main Card Container */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl border border-[#e4e1e6] shadow-xl shadow-[#1b1b1e]/5 overflow-hidden divide-y divide-[#e4e1e6]"
          >
            {/* Step 1: Project Identity */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#dbe1ff] text-[#2563eb] text-xs font-mono font-bold flex items-center justify-center">
                    1
                  </span>
                  <h2 className="text-sm font-display font-bold text-[#1b1b1e]">
                    Project Identity
                  </h2>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#9d4300] tracking-wider">
                  REQUIRED
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#434655] mb-1.5">
                    Project Name
                  </label>
                  <input
                    type="text"
                    required
                    value={projectName}
                    onChange={handleNameChange}
                    placeholder="Acme Web App"
                    className="w-full rounded-lg border border-[#c3c6d7] bg-[#fbf8fc] px-3.5 py-2.5 text-xs font-medium text-[#1b1b1e] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#434655] mb-1.5">
                    Project Slug
                  </label>
                  <input
                    type="text"
                    required
                    value={projectSlug}
                    onChange={handleSlugChange}
                    placeholder="acme-web-app"
                    className="w-full rounded-lg border border-[#c3c6d7] bg-[#fbf8fc] px-3.5 py-2.5 text-xs font-mono text-[#2563eb] focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Framework */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#dbe1ff] text-[#2563eb] text-xs font-mono font-bold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-sm font-display font-bold text-[#1b1b1e]">Framework</h2>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#737686] tracking-wider">
                  SDK TARGET
                </span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {FRAMEWORKS.map((item) => {
                  const isSelected = framework === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setFramework(item)}
                      className={`px-4 py-2 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#dbe1ff]/50 border-[#2563eb] text-[#2563eb] font-semibold shadow-xs"
                          : "bg-white border-[#c3c6d7] text-[#1b1b1e] hover:bg-[#f6f2f7]"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Database Adapter */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#dbe1ff] text-[#2563eb] text-xs font-mono font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="text-sm font-display font-bold text-[#1b1b1e]">
                    Database Adapter
                  </h2>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#737686] tracking-wider">
                  STORAGE
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {DATABASE_ADAPTERS.map((item) => {
                  const isSelected = adapter === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setAdapter(item)}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-medium border flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#dbe1ff]/50 border-[#2563eb] text-[#2563eb] font-semibold"
                          : "bg-white border-[#c3c6d7] text-[#1b1b1e] hover:bg-[#f6f2f7]"
                      }`}
                    >
                      <span>{item}</span>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? "bg-[#2563eb]" : "bg-[#c3c6d7]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Auth Plugins */}
            <div className="p-6 sm:p-7">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#dbe1ff] text-[#2563eb] text-xs font-mono font-bold flex items-center justify-center">
                    4
                  </span>
                  <h2 className="text-sm font-display font-bold text-[#1b1b1e]">Auth Plugins</h2>
                </div>
                <span className="text-[10px] font-mono font-semibold text-[#737686] tracking-wider">
                  MULTI-SELECT
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {plugins.map((plugin) => (
                  <button
                    key={plugin.id}
                    type="button"
                    onClick={() => togglePlugin(plugin.id)}
                    className="p-3 rounded-xl border border-[#c3c6d7] bg-white hover:bg-[#fbf8fc] flex items-center justify-between text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-base text-[#434655]">
                        {plugin.icon}
                      </span>
                      <span className="text-xs font-medium text-[#1b1b1e]">{plugin.label}</span>
                    </div>

                    {/* Toggle Switch Pill */}
                    <span
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                        plugin.enabled ? "bg-[#2563eb] justify-end" : "bg-[#dcd9dd] justify-start"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full bg-white shadow-xs block" />
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Footer Submit Bar */}
            <div className="px-6 py-4 bg-[#fbf8fc] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#434655]">
                Generates <code className="text-[#1b1b1e] font-semibold">auth.ts</code> &amp;
                environment keys
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#004ac6] text-white font-display font-semibold text-xs sm:text-sm shadow-md shadow-[#2563eb]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
              >
                <span>
                  {isSubmitting ? "Provisioning Workspace..." : "Create Project & Continue"}
                </span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}