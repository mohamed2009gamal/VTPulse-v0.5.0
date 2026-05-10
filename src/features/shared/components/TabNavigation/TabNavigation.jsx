import { NavLink } from 'react-router-dom';
import { useEffect, useRef, useState, useCallback } from 'react';
import './Style.css';

const TabNavigation = () => {
  const containerRef = useRef(null);
  const ulRef = useRef(null);
  const leftArrowRef = useRef(null);
  const rightArrowRef = useRef(null);

  const [showTabs, setShowTabs] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollLeft = () => {
    ulRef.current?.scrollBy({ left: -200, behavior: 'smooth' });
    checkScroll();
  };

  const scrollRight = () => {
    ulRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
    checkScroll();
  };

  const checkScroll = useCallback(() => {
    if (ulRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = ulRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  }, []);

  const updateScrollState = useCallback(() => {
    const scrollY = window.scrollY;
    setShowTabs(scrollY > 50);
    checkScroll();
  }, [checkScroll]);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollState();
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleResize = updateScrollState;

    // Initial state
    updateScrollState();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });
    ulRef.current?.addEventListener('scroll', checkScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      ulRef.current?.removeEventListener('scroll', checkScroll);
    };
  }, [updateScrollState, checkScroll]);

  const tabsContainerClass = `tabs-container ${showTabs ? 'show-on-scroll' : ''}`;

  return (
    <div className={tabsContainerClass} ref={containerRef}>
      <div 
        className={`left-arrow ${canScrollLeft ? 'active' : 'inactive'}`}
        ref={leftArrowRef}
        onClick={scrollLeft}
        role="button"
        tabIndex={0}
        aria-label="Scroll tabs left"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </div>

      <ul ref={ulRef}>
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>
        </li>
        <li><NavLink to="/signin" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Sign-in</NavLink></li>
        <li><NavLink to="/register" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Registration</NavLink></li>
        <li><NavLink to="/about-us" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>About-us</NavLink></li>
        <li><NavLink to="/profile" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Profile</NavLink></li>
        <li><NavLink to="/ContactUs" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Contact-us</NavLink></li>
        <li><NavLink to="/buymecoffee" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Buy Me Coffee</NavLink></li>
        <li><NavLink to="/trend-games" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Trend games</NavLink></li>
        <li><NavLink to="/old-games" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Old games</NavLink></li>
        <li><NavLink to="/top-games" className={({ isActive }) => `tab-link ${isActive ? 'active' : ''}`}>Top games</NavLink></li>
      </ul>

      <div 
        className={`right-arrow ${canScrollRight ? 'active' : 'inactive'}`}
        ref={rightArrowRef}
        onClick={scrollRight}
        role="button"
        tabIndex={0}
        aria-label="Scroll tabs right"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </div>
    </div>
  );
};

export default TabNavigation;
