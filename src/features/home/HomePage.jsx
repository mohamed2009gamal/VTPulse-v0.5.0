import React, { useRef } from "react";
import Navbar from "../shared/components/Navbar/Navbar";
import WelcomeSection from "./components/WelcomeSection/WelcomeSection.jsx";
//import AboutUsSectionLinks from "./components/AboutUsSectionLinks/AboutUsSectionLinks";
import AboutUsSection from "./components/AboutUsSection/AboutUsSection";
import SkillsSection from "./components/SkillsSection/SkillsSection";
import MyJourneySection from "./components/MyJourneySection/MyJourneySection";
import BlogsSection from "./components/BlogsSection/BlogsSection";
import BuyMeCoffee from "./components/buymecoffe/buymecoffe";
import CookiesSection from "../shared/components/CookiesSection/CookiesSection";
import BackToTopButton from "../shared/components/BackToTop/BackToTopButtonSection";
import Footer from "../shared/components/Footer/Footer";
import TabNavigation from "../shared/components/TabNavigation/TabNavigation";
import ThemeToggle from "../shared/components/ThemeToggle/ThemeToggle";
import './HomePage.css'; // Create per feature CSS

function HomePage() {
  const homeContentRef = useRef(null);

  return (
    <>
      <div className="home-content page-shell" ref={homeContentRef}>
        <Navbar />
        <WelcomeSection />
        {/* <AboutUsSectionLinks /> */}
        <AboutUsSection />
        <SkillsSection />
        <MyJourneySection />
        <BlogsSection />
        <BuyMeCoffee />
        <CookiesSection />
        <BackToTopButton className="fixed-backtotop" />
        <Footer />
        <div className="tab-nav-container">
          <TabNavigation />
        </div>
      </div>
    </>
  );
}

export default HomePage;
