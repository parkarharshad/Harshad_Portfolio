import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Portfolio } from "./components/Portfolio";
import { UxPrinciples } from "./components/UxPrinciples";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { CustomCursor } from "./components/CustomCursor";
import { Experience } from "./components/Experience";
import { MarqueeRibbon } from "./components/MarqueeRibbon";
import { RamsCaseStudy } from "./components/RamsCaseStudy";
import { ReferoCaseStudy } from "./components/ReferoCaseStudy";
import { MSCGoCaseStudy } from "./components/MSCGoCaseStudy";
import { RaneAgroTechCaseStudy } from "./components/RaneAgroTechCaseStudy";
import { PriyankaCaseStudy } from "./components/PriyankaCaseStudy";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function HomePage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen" style={{ background: "#ffffff", cursor: "none" }}>
      <CustomCursor />
      <Navigation />
      <main>
        <Hero />
        <Portfolio
          onViewCaseStudy={(id) => {
            if (id === "rams") navigate("/rams");
            if (id === "refero") navigate("/refero");
            if (id === "msc") navigate("/msc");
            if (id === "rane") navigate("/rane");
            if (id === "priyanka") navigate("/priyanka");
          }}
        />
        <UxPrinciples />
        <MarqueeRibbon
          words={[
            "Hick's Law", "Fitts's Law", "Jakob's Law", "Miller's Law",
            "Peak-End Rule", "Aesthetic-Usability", "Doherty Threshold",
          ]}
          speed={36}
          background="#fafafa"
        />
        <Experience />
        <About />
        <Contact />
      </main>
    </div>
  );
}

function CaseStudyShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: "#ffffff", cursor: "none" }}>
      <CustomCursor />
      {children}
    </div>
  );
}

function RamsPage() {
  const navigate = useNavigate();
  return <CaseStudyShell><RamsCaseStudy onBack={() => navigate("/")} /></CaseStudyShell>;
}
function ReferoPage() {
  const navigate = useNavigate();
  return <CaseStudyShell><ReferoCaseStudy onBack={() => navigate("/")} /></CaseStudyShell>;
}
function MscPage() {
  const navigate = useNavigate();
  return <CaseStudyShell><MSCGoCaseStudy onBack={() => navigate("/")} /></CaseStudyShell>;
}
function RanePage() {
  const navigate = useNavigate();
  return <CaseStudyShell><RaneAgroTechCaseStudy onBack={() => navigate("/")} /></CaseStudyShell>;
}
function PriyankPage() {
  const navigate = useNavigate();
  return <CaseStudyShell><PriyankaCaseStudy onBack={() => navigate("/")} /></CaseStudyShell>;
}

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("light");
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rams" element={<RamsPage />} />
        <Route path="/refero" element={<ReferoPage />} />
        <Route path="/msc" element={<MscPage />} />
        <Route path="/rane" element={<RanePage />} />
        <Route path="/priyanka" element={<PriyankPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}
