import React, { useState } from "react";
import { SIDEBAR_ITEMS } from "../../data/dashboardData.js";
import {
  ApiKeysTab,
  DashboardHeader,
  DashboardSidebar,
  OverviewTab,
  SessionsTab,
  SettingsTab,
  WebhooksTab
} from "./indes.js";




export function Dashboard({
  user,
  projects = [],
  activeProject,
  onSelectProject,
  onNewProject,
  onBackHome,
  onSignOut,
}) {
  const project = activeProject || {
    id: "proj_acme_prod_94f2",
    name: "Acme Web App",
    slug: "acme-web-app",
    framework: "Next.js",
    adapter: "Drizzle",
    plugins: ["passkey", "github", "email"],
  };

  const [environment, setEnvironment] = useState("Production");
  const [activeNav, setActiveNav] = useState("overview");

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8fc] text-[#1b1b1e]">
      <DashboardHeader
        project={project}
        projects={projects}
        environment={environment}
        onEnvironmentChange={setEnvironment}
        onSelectProject={onSelectProject}
        onNewProject={onNewProject}
        onBackHome={onBackHome}
        onSignOut={onSignOut}
      />

      <div className="flex-1 flex">
        <DashboardSidebar
          user={user}
          project={project}
          activeNav={activeNav}
          onSelectNav={setActiveNav}
        />

        <main className="flex-1 p-6 lg:p-10 max-w-6xl">
          {/* Mobile Tab Strip */}
          <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-4 mb-6 border-b border-[#e4e1e6]">
            {SIDEBAR_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${activeNav === item.id
                    ? "bg-[#2563eb] text-white"
                    : "bg-white border border-[#e4e1e6] text-[#434655]"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {activeNav === "overview" && <OverviewTab project={project} environment={environment} />}
          {activeNav === "keys" && <ApiKeysTab project={project} environment={environment} />}
          {activeNav === "sessions" && <SessionsTab />}
          {activeNav === "webhooks" && <WebhooksTab project={project} />}
          {activeNav === "settings" && <SettingsTab project={project} />}
        </main>
      </div>

      <footer className="w-full py-4 px-6 lg:px-8 border-t border-[#e4e1e6] bg-white flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#434655]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
          <span className="font-mono">© 2026 MyAuthify Inc.</span>
          <span>All systems operational. SOC2 Type II Certified.</span>
        </div>
        <div className="flex items-center gap-5">
          <button type="button" onClick={onBackHome} className="hover:text-[#1b1b1e]">
            Security Architecture
          </button>
          <button type="button" onClick={onBackHome} className="hover:text-[#1b1b1e]">
            WebAuthn Specs
          </button>
          <button type="button" onClick={onBackHome} className="hover:text-[#1b1b1e]">
            Changelog
          </button>
          <span className="text-[#006242] font-medium">System Status</span>
        </div>
      </footer>
    </div>
  );
}