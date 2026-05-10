import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { NavLink, useNavigate, Routes, Route } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import VtPulseLogo from '../features/shared/components/VtPulseLogo/VtPulseLogo';
import { apiCall } from '../services/api';

// Lazy load dashboard pages
import Overview from './Overview';
import Messages from './Messages';
import Analytics from './Analytics';
import Blogs from './Blogs';
import Archive from './Archive';
import Settings from './Settings';

import './styles/Dashboard.css';

const navItems = [
  { to: '/dashboard', label: 'Overview', exact: true, icon: 'overview' },
  { to: '/dashboard/messages', label: 'Messages', icon: 'messages' },
  { to: '/dashboard/analytics', label: 'Analytics', icon: 'analytics' },
  { to: '/dashboard/blogs', label: 'Blogs', icon: 'blogs' },
  { to: '/dashboard/archive', label: 'Archive', icon: 'archive' },
  { to: '/dashboard/settings', label: 'Settings', icon: 'settings' }
];

// SVG Icons for navigation
const NavIcon = ({ type }) => {
  const icons = {
    overview: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="7" height="7" rx="1.5" />
        <rect x="11" y="2" width="7" height="7" rx="1.5" />
        <rect x="2" y="11" width="7" height="7" rx="1.5" />
        <rect x="11" y="11" width="7" height="7" rx="1.5" />
      </svg>
    ),
    messages: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 5.5C3 4.67157 3.67157 4 4.5 4H15.5C16.3284 4 17 4.67157 17 5.5V14.5C17 15.3284 16.3284 16 15.5 16H4.5C3.67157 16 3 15.3284 3 14.5V5.5Z" />
        <path d="M3 6L10 11L17 6" />
      </svg>
    ),
    analytics: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 18H3V3" />
        <path d="M7 14L10 10L13 12L17 6" />
      </svg>
    ),
    blogs: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 4H16V16H4V4Z" />
        <path d="M4 8H16" />
        <path d="M7 12H10" />
      </svg>
    ),
    archive: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 6H17V17C17 17.5523 16.5523 18 16 18H4C3.44772 18 3 17.5523 3 17V6Z" />
        <path d="M3 6L5 2H15L17 6" />
        <path d="M7 10H13" />
      </svg>
    ),
    settings: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="10" cy="10" r="3" />
        <path d="M10 2V5M10 15V18M2 10H5M15 10H18M4.343 4.343L6.464 6.464M13.536 13.536L15.657 15.657M4.343 15.657L6.464 13.536M13.536 6.464L15.657 4.343" />
      </svg>
    )
  };
  return icons[type] || null;
};

export default function DashboardLayout() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [adminEmail, setAdminEmail] = useState(localStorage.getItem('adminEmail') || '');
  const [error, setError] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);

  const checkAuth = useCallback(async () => {
    try {
      const data = await apiCall('/auth/status');

      if (!data?.logged || !data?.email) {
        localStorage.removeItem('adminEmail');
        navigate('/admin');
        return;
      }

      localStorage.setItem('adminEmail', data.email);
      setAdminEmail(data.email);
      setError(null);
      setLoading(false);
    } catch (err) {
      console.error('Auth check failed:', err);
      localStorage.removeItem('adminEmail');
      setError(err?.message || 'Session expired');
      navigate('/admin');
    }
  }, [navigate]);

  useEffect(() => {
    checkAuth();
    const interval = window.setInterval(checkAuth, 60000);
    return () => window.clearInterval(interval);
  }, [checkAuth]);

  useEffect(() => {
    const previous = document.title;
    document.title = 'VTPulse Dashboard';
    return () => {
      document.title = previous;
    };
  }, []);

  const handleLogout = async () => {
    try {
      await apiCall('/auth/admin/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    }

    localStorage.removeItem('adminEmail');
    setAdminEmail('');
    navigate('/admin');
  };

  const adminLabel = useMemo(() => adminEmail || 'admin@venomtech.local', [adminEmail]);
  const adminInitial = useMemo(() => adminLabel.charAt(0).toUpperCase(), [adminLabel]);

  if (loading) {
    return (
      <div className="dashboard-loading" data-theme={theme}>
        <div className="dashboard-loading-content">
          <div className="dashboard-loading-brand">
            <VtPulseLogo theme={theme} className="dashboard-loading-logo" />
            <span className="dashboard-loading-title">VTPulse</span>
          </div>
          <div className="dashboard-loading-spinner">
            <div className="loading-track" />
            <div className="loading-fill" />
          </div>
          <div className="dashboard-loading-text">
            <strong>Preparing your workspace</strong>
            <p>Validating session and loading live panels...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`dashboard-layout ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`} data-theme={theme}>
      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-backdrop" />
        
        {/* Brand Header */}
        <div className="dashboard-brand">
          <div className="brand-icon">
            <VtPulseLogo theme={theme} className="brand-logo-svg" />
          </div>
          <div className="brand-text">
            <span className="brand-kicker">Admin Control</span>
            <strong className="brand-title">VTPulse</strong>
          </div>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={sidebarCollapsed ? "M4 2L10 8L4 14" : "M12 2L6 8L12 14"} />
            </svg>
          </button>
        </div>

        {/* User Profile Card */}
        <div className="dashboard-user-card">
          <div className="user-avatar">
            <span className="avatar-initial">{adminInitial}</span>
            <span className="avatar-status" />
          </div>
          <div className="user-info">
            <strong className="user-email">{adminLabel}</strong>
            <span className="user-role">Administrator</span>
          </div>
          <div className="user-live-badge">
            <span className="live-pulse" />
            <span className="live-text">Live</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <div className="nav-section-label">Menu</div>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              exact={item.exact}
              className="nav-link"
              activeClassName="active"
              onMouseEnter={() => sidebarCollapsed && setActiveTooltip(item.label)}
              onMouseLeave={() => setActiveTooltip(null)}
            >
              <span className="nav-icon"><NavIcon type={item.icon} /></span>
              <span className="nav-label">{item.label}</span>
              {sidebarCollapsed && activeTooltip === item.label && (
                <span className="nav-tooltip">{item.label}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="theme-control">
            <span className="theme-icon">
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="8" cy="8" r="3.5" />
                  <path d="M8 1V2.5M8 13.5V15M1 8H2.5M13.5 8H15M3.05 3.05L4.1 4.1M11.9 11.9L12.95 12.95M3.05 12.95L4.1 11.9M11.9 4.1L12.95 3.05" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M8 1C4.5 1 2 4 2 7C2 10.5 4.5 13 8 13C11.5 13 14 10.5 14 7C14 4 11.5 1 8 1Z" />
                  <path d="M8 1V3" />
                </svg>
              )}
            </span>
            <span className="theme-label">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <span className="toggle-track">
                <span className="toggle-thumb" />
              </span>
            </button>
          </div>

          <button onClick={handleLogout} className="logout-btn">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 15H3C2.44772 15 2 14.5523 2 14V4C2 3.44772 2.44772 3 3 3H7" />
              <path d="M12 12L16 9L12 6" />
              <path d="M16 9H7" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        {/* Top Bar */}
        <header className="dashboard-header">
          <div className="header-breadcrumb">
            <span className="breadcrumb-app">VTPulse</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 2L10 7L5 12" />
            </svg>
            <span className="breadcrumb-current">Dashboard</span>
          </div>
          <div className="header-actions">
            <button className="header-btn" aria-label="Notifications">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M3 8C3 5.23858 5.23858 3 8 3H12C14.7614 3 17 5.23858 17 8V12C17 14.7614 14.7614 17 12 17H8C5.23858 17 3 14.7614 3 12V8Z" />
                <path d="M7 17C7 17 7.5 19 10 19C12.5 19 13 17 13 17" />
                <path d="M10 7V10" />
              </svg>
              <span className="header-badge">3</span>
            </button>
            <div className="header-divider" />
            <div className="header-user">
              <span className="header-user-name">{adminLabel.split('@')[0]}</span>
              <div className="header-user-avatar">
                <span>{adminInitial}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Error Banner */}
        {error && (
          <div className="dashboard-banner dashboard-banner-error">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="9" cy="9" r="7" />
              <path d="M9 5V9M9 12H9.01" />
            </svg>
            <span>{error}</span>
            <button onClick={() => setError(null)} className="banner-close">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3L11 11M11 3L3 11" />
              </svg>
            </button>
          </div>
        )}

        {/* Page Content */}
        <div className="dashboard-content">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/archive" element={<Archive />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}