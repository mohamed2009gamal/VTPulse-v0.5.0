import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { ChatProvider } from "./contexts/ChatContext";
import HomePage from "./features/home/HomePage";
import BlogsPage from "./features/blogs/BlogsPage";
import SkillsPage from "./features/skills/SkillsPage";
import BuyMeCoffeePage from "./features/buymecoffee/buymecoffeepage";
// import BlogsPage from "./features/blogs/BlogsPage";
import ContactUs from "./features/contactus/ContactUs";
import Admin from "./features/admin/Admin";
import DashboardLayout from "./Dashboard/DashboardLayout";
import PageNotFound from "./features/PageNotFound/PageNotFound";
import SiteTracker from "./Components/SiteTracker";
import IntroAnimation from "./features/home/components/IntroAnimation/IntroAnimation";
import AIChat from "./features/shared/components/AIChat/AIbotSection";

import Loader from "./features/shared/components/Loader/Loader";
import { LoadingProvider, useLoading } from "./contexts/LoadingContext";
import { useTranslation } from 'react-i18next';
import './styles/globals.css';
import './App.css';

function AppContent() {

  const [showIntro, setShowIntro] = useState(false);
  const [introTrigger, setIntroTrigger] = useState(0);
  const { showLoader, progress } = useLoading();

  useEffect(() => {
    const introSeen = window.sessionStorage.getItem("introShown");
    if (!introSeen) {
      window.sessionStorage.setItem("introShown", "true");
      setShowIntro(true);
      setIntroTrigger((prev) => prev + 1);
    }
  }, []);

  const handleIntroComplete = () => {
    setShowIntro(false);
  };

  if (showLoader) {
    return <Loader progress={progress} />;
  }

  return (
    <>
      <SiteTracker />
      <div className="app-wrapper">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ContactUs" element={<ContactUs />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/signin" element={<Admin />} />
          <Route path="/register" element={<Admin />} />
          <Route path="/dashboard/*" element={<DashboardLayout />} />
          <Route path="/blogs" element={<BlogsPage />} />
          <Route path="/skills" element={<SkillsPage />} />
          <Route path="/buymecoffee" element={<BuyMeCoffeePage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
        {showIntro && (
          <IntroAnimation trigger={introTrigger} onComplete={handleIntroComplete} />
        )}
      </div>
    </>
  );
}

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    document.documentElement.lang = i18n.language;
    const dir = i18n.dir();
    document.documentElement.dir = dir;
  }, [i18n.language, i18n.dir]);

  return (
    <ThemeProvider>
      <LoadingProvider>
        <ChatProvider>
          <BrowserRouter>
            <AppContent />
            <AIChat />
          </BrowserRouter>
        </ChatProvider>
      </LoadingProvider>
    </ThemeProvider>
  );
}

export default App;

