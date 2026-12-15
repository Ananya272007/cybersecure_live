import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatbotSlot from "./components/ChatbotSlot";
import HomePage from "./pages/HomePage";
import UnderstandingActPage from "./pages/UnderstandingActPage";
import YourRightsPage from "./pages/YourRightsPage";
import CompanyResponsibilitiesPage from "./pages/CompanyResponsibilitiesPage";
import RealWorldCasesPage from "./pages/RealWorldCasesPage";
import DataBreachesPage from "./pages/DataBreachesPage";
import PenaltiesPage from "./pages/PenaltiesPage";
import TakeActionPage from "./pages/TakeActionPage";
import AboutPage from "./pages/AboutPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#0F2537]">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/understanding-the-act" element={<UnderstandingActPage />} />
            <Route path="/your-rights" element={<YourRightsPage />} />
            <Route path="/company-responsibilities" element={<CompanyResponsibilitiesPage />} />
            <Route path="/real-world-cases" element={<RealWorldCasesPage />} />
            <Route path="/data-breaches" element={<DataBreachesPage />} />
            <Route path="/penalties" element={<PenaltiesPage />} />
            <Route path="/take-action" element={<TakeActionPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
        <ChatbotSlot />
      </div>
    </BrowserRouter>
  );
}
