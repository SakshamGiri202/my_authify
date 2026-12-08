
import './components/LandingPage/index.js'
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

function App() {
  

  return (
    <>
     {/* <LandingPage/> */}
     <div className="min-h-screen relative overflow-x-hidden selection:bg-[#2563eb] selection:text-white">
      {/* Ambient Background Grid & Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-275 h-125 bg-linear-to-tr from-[#2563eb]/15 via-[#fd761a]/10 to-[#007d55]/15 blur-[140px] rounded-full" />
        <div className="absolute inset-0 grid-bg opacity-80" />
      </div>

      <Navbar/>

      <main className="relative z-10 pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <HeroSection/>
        <SdkTerminal/>
        <ShowcaseSection/>
        <LiveSandbox />
        <DeveloperConsole />
        <FeaturesGrid />
        <CtaBanner/>
      </main>

      <Footer />
    </div>
    </>
  )
}

export default App
