
import React, { useState } from "react";
import {
  CtaBanner,
  DeveloperConsole,
  FeaturesGrid,
  Footer,
  HeroSection,
  LiveSandbox,
  Navbar,
  SdkTerminal,
  ShowcaseSection
} from './components/LandingPage/index.js'
import { LoginPage } from "./components/AuthPage/LoginPage.jsx";
import { CreateProjectOnboarding } from "./components/CreateProjectOnboarding.jsx";

function App() {
  const [view, setView] = useState("landing");
  const [user, setUser] = useState(null);
  const [projects, setProjects] = useState([]);
  const [activeProject, setActiveProject] = useState(null);

  // Triggered when clicking "Launch App", "Sign In", or "Get Started"
  const handleRequireAuth = () => {
    if (!user) {
      setView("login");
    } else if (projects.length === 0) {
      setView("onboarding");
    } else {
      setView("dashboard");
    }
  };

  // Triggered after LoginPage authentication succeeds
  const handleLoginSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    // First-time user check: if no projects exist yet, prompt project creation
    if (projects.length === 0) {
      setView("onboarding");
    } else {
      setView("dashboard");
    }
  };

  // Triggered when CreateProjectOnboarding submits
  const handleProjectCreated = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
    setActiveProject(newProject);
    setView("dashboard");
  };

  const handleSignOut = () => {
    setUser(null);
    setView("landing");
  };

  // 1. Sign-In Portal View
  if (view === "login") {
    return (
      <LoginPage
        onSuccess={handleLoginSuccess}
        onBack={() => setView("landing")}
      />
    );
  }

  // 2. First-Time User Onboarding View (Create New Project)
  if (view === "onboarding" && user) {
    return (
      <CreateProjectOnboarding
        user={user}
        onProjectCreated={handleProjectCreated}
        onCancel={projects.length > 0 ? () => setView("dashboard") : null}
      />
    );
  }

  // 3. Protected Dashboard View
  if (view === "dashboard" && user) {
    return (
      <div className="min-h-screen bg-[#fbf8fc] text-[#1b1b1e]">
        <header className="h-16 px-6 lg:px-12 border-b border-[#e4e1e6] bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-lg text-[#2563eb]">
              MyAuthify
            </span>
            {activeProject && (
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-[#f0edf1] border border-[#c3c6d7] text-xs font-mono">
                <span className="font-semibold text-[#1b1b1e]">{activeProject.name}</span>
                <span className="text-[#737686]">({activeProject.framework} · {activeProject.adapter})</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setView("onboarding")}
              className="px-3 py-1.5 rounded-lg bg-[#dbe1ff]/60 border border-[#b4c5ff] text-[#2563eb] text-xs font-semibold hover:bg-[#dbe1ff] cursor-pointer"
            >
              + New Project
            </button>
            <button
              type="button"
              onClick={() => setView("landing")}
              className="px-3 py-1.5 rounded-lg border border-[#c3c6d7] text-xs font-medium hover:bg-[#f6f2f7] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="px-3 py-1.5 rounded-lg bg-[#ffdad6] text-[#93000a] text-xs font-semibold hover:bg-[#ba1a1a]/15 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 lg:px-12 pb-20">
          <DeveloperConsole />
        </main>
      </div>
    );
  }


  return (
    <>
      {/* <LandingPage/> */}
      <div className="min-h-screen relative overflow-x-hidden selection:bg-[#2563eb] selection:text-white">
        {/* Ambient Background Grid & Glow */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-275 h-125 bg-linear-to-tr from-[#2563eb]/15 via-[#fd761a]/10 to-[#007d55]/15 blur-[140px] rounded-full" />
          <div className="absolute inset-0 grid-bg opacity-80" />
        </div>
        {/* Pass onLaunchClick to Navbar so "Launch App" opens LoginPage */}
        <Navbar onLaunchClick={handleRequireAuth} user={user} />

        <main className="relative z-10 pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
          <HeroSection onGetStartedClick={handleRequireAuth} />
          <SdkTerminal />
          <ShowcaseSection />
          <LiveSandbox />
          <DeveloperConsole />
          <FeaturesGrid />
          <CtaBanner onGetStartedClick={handleRequireAuth} />
        </main>

        <Footer />
      </div>
    </>
  )
}

export default App
