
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
import { Dashboard } from "./components/dashboard/Dashboard.jsx";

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
      setView("Dashboard");
    }
  };

  // Triggered after LoginPage authentication succeeds
  const handleLoginSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    // First-time user check: if no projects exist yet, prompt project creation
    if (projects.length === 0) {
      setView("onboarding");
    } else {
      setView("Dashboard");
    }
  };

  // Triggered when CreateProjectOnboarding submits
  const handleProjectCreated = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
    setActiveProject(newProject);
    setView("Dashboard");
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
        onCancel={projects.length > 0 ? () => setView("Dashboard") : null}
      />
    );
  }

  // 3. Protected Dashboard View
 if (view === "Dashboard" && user) {
    return (
      <Dashboard
        user={user}
        projects={projects}
        activeProject={activeProject}
        onSelectProject={setActiveProject}
        onNewProject={() => setView("onboarding")}
        onBackHome={() => setView("landing")}
        onSignOut={handleSignOut}
      />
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
