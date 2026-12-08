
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


function App() {
  const [view, setView] = useState("landing");
  const [user, setUser] = useState(null);

  // Triggered when clicking "Launch App", "Sign In", or "Get Started"
  const handleRequireAuth = () => {
    if (user) {
      setView("dashboard");
    } else {
      setView("login");
    }
  };

  // Triggered when LoginPage form succeeds
  const handleLoginSuccess = (authenticatedUser) => {
    setUser(authenticatedUser);
    setView("dashboard");
  };

  // Triggered on Sign Out from the Dashboard
  const handleSignOut = () => {
    setUser(null);
    setView("landing");
  };

  // 1. Dedicated Sign-In Portal View (image_1a9e67.jpg)
  if (view === "login") {
    return (
      <LoginPage
        onSuccess={handleLoginSuccess}
        onBack={() => setView("landing")}
      />
    );
  }

  // 2. Protected Dashboard View (renders DeveloperConsole after sign-in)
  if (view === "dashboard" && user) {
    return (
      <div className="min-h-screen bg-[#fbf8fc] text-[#1b1b1e]">
        <header className="h-16 px-6 lg:px-12 border-b border-[#e4e1e6] bg-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-display font-extrabold text-lg text-[#2563eb]">
              MyAuthify Console
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#6ffbbe]/40 border border-[#4edea3] text-[11px] font-mono text-[#005236]">
              {user.email}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setView("landing")}
              className="px-3 py-1.5 rounded-lg border border-[#c3c6d7] text-xs font-medium hover:bg-[#f6f2f7]"
            >
              Back to Home
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="px-3 py-1.5 rounded-lg bg-[#ffdad6] text-[#93000a] text-xs font-semibold hover:bg-[#ba1a1a]/15"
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
        <SdkTerminal/>
        <ShowcaseSection/>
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
