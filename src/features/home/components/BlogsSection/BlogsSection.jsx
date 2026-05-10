import React, { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../../contexts/ThemeContext";
import io from 'socket.io-client';
import BlogCard from "./BlogCard";

import "./Style.css";

const BlogsContent = () => {
  const [activeBlog, setActiveBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOption, setSortOption] = useState('date-desc');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navigate = useNavigate();
  const containerRef = useRef(null);
  const gridRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // ─── REAL-TIME: Socket connection ───
  useEffect(() => {
    // Connect to backend socket server. During local development the
    // backend runs on port 4000; in production use the same origin.
    const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    const socketUrl = isLocal ? `${window.location.protocol}//${window.location.hostname}:4000` : undefined;

    const newSocket = socketUrl
      ? io(socketUrl, { transports: ['websocket', 'polling'], withCredentials: true })
      : io({ transports: ['websocket', 'polling'], withCredentials: true });

    newSocket.on('connect', () => {
      console.log('Socket connected:', newSocket.id);
      newSocket.emit('join', 'blogs');
    });

    newSocket.on('blogUpdate', (updatedBlog) => {
      setBlogs(prev => {
        const index = prev.findIndex(b => b._id === updatedBlog._id);
        if (index > -1) {
          const newBlogs = [...prev];
          newBlogs[index] = updatedBlog;
          return newBlogs;
        }
        return [updatedBlog, ...prev];
      });
    });

    newSocket.on('blogCreated', (newBlog) => {
      setBlogs(prev => [newBlog, ...prev]);
    });

    newSocket.on('blogDeleted', (deletedId) => {
      setBlogs(prev => prev.filter(b => b._id !== deletedId));
    });

    setSocket(newSocket);
    return () => newSocket.close();
  }, []);

  // ─── REAL-TIME: Scroll progress ───
  useEffect(() => {
    let rafId = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
        setScrollProgress(progress);
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // ─── REAL-TIME: Computed stats ───
  const categories = Array.from(new Set(blogs.map(b => b.category).filter(Boolean)));

  const totalViews = blogs.reduce((a, b) => a + (b.views || 0), 0);
  const totalReads = blogs.reduce((a, b) => a + (b.reads || 0), 0);
  const totalArticles = blogs.length;
  const totalCategories = categories.length;

  const handleCategorySelect = useCallback((cat) => {
    setSelectedCategory(prev => prev === cat ? null : cat);
  }, []);

  const sortBlogs = useCallback((list) => {
    const sorted = [...list];
    switch (sortOption) {
      case 'date-asc':
        sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'date-desc':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'title-asc':
        sorted.sort((a, b) => (a.title || '').toLowerCase().localeCompare((b.title || '').toLowerCase()));
        break;
      case 'title-desc':
        sorted.sort((a, b) => (b.title || '').toLowerCase().localeCompare((a.title || '').toLowerCase()));
        break;
      default:
        break;
    }
    return sorted;
  }, [sortOption]);

  const filteredBlogs = blogs.filter(b => !selectedCategory || b.category === selectedCategory);
  const sortedBlogs = sortBlogs(filteredBlogs);

  // ─── MAX 4 BLOGS ───
  const MAX_DISPLAY = 4;
  const displayedBlogs = sortedBlogs.slice(0, MAX_DISPLAY);
  const hasMore = sortedBlogs.length > MAX_DISPLAY;

  const fetchBlogs = useCallback(async () => {
    try {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setBlogs(data);
    } catch (err) {
      console.error('Error fetching blogs:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBlogs();
    const interval = setInterval(fetchBlogs, 30000);
    return () => clearInterval(interval);
  }, [fetchBlogs]);

  const handleViewAll = useCallback(() => {
    navigate('/blogs');
  }, [navigate]);

  // Loading state
  if (loading) {
    return (
      <section className={`vt-blogs-section ${isDark ? "vt-blogs-dark" : "vt-blogs-light"}`}>
        <div className="vt-blogs-container">
          <div className="vt-skeleton-hero">
            <div className="vt-skeleton-bar vt-skeleton-accent" style={{ width: '60%' }} />
            <div className="vt-skeleton-bar" style={{ width: '40%' }} />
          </div>
          <div className="vt-skeleton-grid">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="vt-skeleton-card">
                <div className="vt-skeleton-image" />
                <div className="vt-skeleton-content">
                  <div className="vt-skeleton-bar vt-skeleton-short" />
                  <div className="vt-skeleton-bar" />
                  <div className="vt-skeleton-bar vt-skeleton-long" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={containerRef} className={`vt-blogs-section ${isDark ? "vt-blogs-dark" : "vt-blogs-light"}`}>
      {/* Scroll Progress Bar */}
      <div className="vt-scroll-track" aria-hidden="true">
        <motion.div 
          className="vt-scroll-fill"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <div className="vt-blogs-container">
        {/* Hero Section */}
        <motion.div 
          className="vt-blogs-hero"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="vt-hero-label">BLOG ARCHIVE</div>

          <h1 className="vt-hero-title">
            <span className="vt-hero-bracket">[</span>
            <span className="vt-hero-word vt-hero-red">READ</span>
            <span className="vt-hero-divider">/</span>
            <span className="vt-hero-word">LEARN</span>
            <span className="vt-hero-divider">/</span>
            <span className="vt-hero-word vt-hero-blue">GROW</span>
            <span className="vt-hero-bracket">]</span>
          </h1>

          <p className="vt-hero-subtitle">
            Insights, stories, and technical deep dives. 
            <span className="vt-hero-accent"> {totalArticles} articles</span> published.
          </p>

          {/* Stats Strip */}
          <div className="vt-hero-stats">
            <div className="vt-hero-stat">
              <span className="vt-hero-stat-num">{String(totalArticles).padStart(3, '0')}</span>
              <span className="vt-hero-stat-label">ARTICLES</span>
            </div>
            <div className="vt-hero-stat-divider" aria-hidden="true" />
            <div className="vt-hero-stat">
              <span className="vt-hero-stat-num">{String(totalCategories).padStart(2, '0')}</span>
              <span className="vt-hero-stat-label">CATEGORIES</span>
            </div>
            <div className="vt-hero-stat-divider" aria-hidden="true" />
            <div className="vt-hero-stat">
              <span className="vt-hero-stat-num">{String(totalViews).padStart(4, '0')}</span>
              <span className="vt-hero-stat-label">VIEWS</span>
            </div>
            <div className="vt-hero-stat-divider" aria-hidden="true" />
            <div className="vt-hero-stat">
              <span className="vt-hero-stat-num">{String(totalReads).padStart(4, '0')}</span>
              <span className="vt-hero-stat-label">READS</span>
            </div>
          </div>
        </motion.div>

        {/* Controls Bar */}
        <motion.div 
          className="vt-controls-bar"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="vt-controls-left">
            <span className="vt-controls-label">FILTER</span>
            <div className="vt-filter-group">
              <motion.button
                className={`vt-filter-btn ${!selectedCategory ? 'vt-filter-active' : ''}`}
                onClick={() => handleCategorySelect(null)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                ALL
              </motion.button>
              {categories.map(c => (
                <motion.button
                  key={c}
                  className={`vt-filter-btn ${selectedCategory === c ? 'vt-filter-active' : ''}`}
                  onClick={() => handleCategorySelect(c)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {c.toUpperCase()}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="vt-controls-right">
            <span className="vt-controls-label">SORT</span>
            <div className="vt-sort-wrapper">
              <select
                className="vt-sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                aria-label="Sort articles"
              >
                <option value="date-desc">NEWEST FIRST</option>
                <option value="date-asc">OLDEST FIRST</option>
                <option value="title-asc">A → Z</option>
                <option value="title-desc">Z → A</option>
              </select>
              <span className="vt-sort-arrow" aria-hidden="true">↓</span>
            </div>
          </div>
        </motion.div>

        {/* Active Filter Indicator */}
        <AnimatePresence>
          {selectedCategory && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="vt-active-filter"
            >
              <span className="vt-filter-tag">
                CATEGORY: {selectedCategory.toUpperCase()}
                <button 
                  className="vt-filter-clear"
                  onClick={() => setSelectedCategory(null)}
                  aria-label="Clear filter"
                >
                  ✕
                </button>
              </span>
              <span className="vt-filter-count">
                {filteredBlogs.length} RESULT{filteredBlogs.length !== 1 ? 'S' : ''}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Layout */}
        <div className="vt-main-layout">
          {/* Blog Grid */}
          <div className="vt-grid-column">
            <div ref={gridRef} className="vt-blog-grid">
              <AnimatePresence mode="popLayout">
                {displayedBlogs.map((blog, index) => (
                  <motion.div
                    key={blog._id}
                    layout
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    className="vt-grid-item"
                  >
                    <BlogCard
                      blog={blog}
                      activeBlog={activeBlog}
                      setActiveBlog={setActiveBlog}
                      showControls={false}
                      onCategoryClick={handleCategorySelect}
                      index={index}
                      theme={index % 3 === 0 ? 'blue' : 'red'}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* SHOWING X OF Y + VIEW MORE */}
            <motion.div 
              className="vt-view-more-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="vt-view-more-info">
                <span className="vt-view-more-showing">
                  SHOWING <span className="vt-view-more-num">{displayedBlogs.length}</span> OF <span className="vt-view-more-total">{sortedBlogs.length}</span> ARTICLES
                </span>
                <div className="vt-view-more-bar">
                  <motion.div 
                    className="vt-view-more-progress"
                    initial={{ width: 0 }}
                    animate={{ width: `${(displayedBlogs.length / Math.max(sortedBlogs.length, 1)) * 100}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              <div className="vt-view-more-actions">
                <motion.button
                  className="vt-btn vt-btn-primary vt-btn-view-all"
                  onClick={handleViewAll}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>VIEW ALL ARTICLES</span>
                  <span className="vt-btn-arrow" aria-hidden="true">→</span>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <aside className="vt-sidebar">
            <div className="vt-sidebar-block">
              <h3 className="vt-sidebar-title">
                <span className="vt-sidebar-bracket" aria-hidden="true">[</span>
                STATS
                <span className="vt-sidebar-bracket" aria-hidden="true">]</span>
              </h3>

              <div className="vt-sidebar-stats">
                <div className="vt-sidebar-stat">
                  <span className="vt-sidebar-stat-num">{String(totalArticles).padStart(3, '0')}</span>
                  <span className="vt-sidebar-stat-label">TOTAL ARTICLES</span>
                </div>
                <div className="vt-sidebar-stat">
                  <span className="vt-sidebar-stat-num">{String(totalCategories).padStart(2, '0')}</span>
                  <span className="vt-sidebar-stat-label">CATEGORIES</span>
                </div>
                <div className="vt-sidebar-stat">
                  <span className="vt-sidebar-stat-num">{String(totalViews).padStart(4, '0')}</span>
                  <span className="vt-sidebar-stat-label">TOTAL VIEWS</span>
                </div>
                <div className="vt-sidebar-stat">
                  <span className="vt-sidebar-stat-num">{String(totalReads).padStart(4, '0')}</span>
                  <span className="vt-sidebar-stat-label">TOTAL READS</span>
                </div>
                <div className="vt-sidebar-stat">
                  <span className="vt-sidebar-stat-num">
                    {String(Math.max(0, sortedBlogs.length - displayedBlogs.length)).padStart(2, '0')}
                  </span>
                  <span className="vt-sidebar-stat-label">REMAINING</span>
                </div>
              </div>
            </div>

            <div className="vt-sidebar-block">
              <h3 className="vt-sidebar-title">
                <span className="vt-sidebar-bracket" aria-hidden="true">[</span>
                CATEGORIES
                <span className="vt-sidebar-bracket" aria-hidden="true">]</span>
              </h3>
              <div className="vt-category-list">
                {categories.map(cat => {
                  const count = blogs.filter(b => b.category === cat).length;
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      className={`vt-category-item ${isActive ? 'vt-category-active' : ''}`}
                      onClick={() => handleCategorySelect(cat)}
                    >
                      <span className="vt-category-name">{cat.toUpperCase()}</span>
                      <span className="vt-category-count">{String(count).padStart(2, '0')}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {activeBlog && (
          <motion.div 
            className="vt-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBlog(null)}
          >
            <motion.div 
              className="vt-modal"
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Article reader"
            >
              <div className="vt-modal-header">
                <span className="vt-modal-label">ARTICLE</span>
                <button 
                  className="vt-modal-close"
                  onClick={() => setActiveBlog(null)}
                  aria-label="Close article"
                >
                  ✕
                </button>
              </div>

              <div className="vt-modal-body">
                <h2 className="vt-modal-title">
                  <span className="vt-modal-bracket" aria-hidden="true">[</span>
                  {activeBlog.title || "UNTITLED"}
                  <span className="vt-modal-bracket" aria-hidden="true">]</span>
                </h2>

                <div className="vt-modal-meta">
                  <span className="vt-modal-category">{activeBlog.category?.toUpperCase()}</span>
                  <span className="vt-modal-divider" aria-hidden="true">/</span>
                  <span className="vt-modal-date">
                    {new Date(activeBlog.createdAt).toLocaleDateString('en-US', { 
                      month: 'short', day: 'numeric', year: 'numeric' 
                    }).toUpperCase()}
                  </span>
                </div>

                <div className="vt-modal-content">
                  {activeBlog.content}
                </div>
              </div>

              <div className="vt-modal-footer">
                <button 
                  className="vt-btn vt-btn-outline"
                  onClick={() => setActiveBlog(null)}
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default React.memo(BlogsContent);