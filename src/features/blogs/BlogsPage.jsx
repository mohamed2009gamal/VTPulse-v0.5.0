import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import Navbar from '../shared/components/Navbar/Navbar';
import BlogCard from '../home/components/BlogsSection/BlogCard';
import Loader from '../shared/components/Loader/Loader';
import { useLoading } from '../../contexts/LoadingContext';
import { useTranslation } from 'react-i18next';
import './Style.css';
import BackToTopButton from '../shared/components/BackToTop/BackToTopButtonSection';
import Footer from '../shared/components/Footer/Footer';
import TabNavigation from '../shared/components/TabNavigation/TabNavigation';

function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [sortOption, setSortOption] = useState('date-desc');
  const [activeBlog, setActiveBlog] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const { showLoader } = useLoading();
  const { t } = useTranslation();

  // Extract unique categories
  const categories = Array.from(new Set(blogs.map(b => b.category).filter(Boolean)));

  const handleBlogUpdate = useCallback((updatedBlog) => {
    setBlogs(prev => {
      const index = prev.findIndex(b => b._id === updatedBlog._id);
      if (index > -1) {
        const newBlogs = [...prev];
        newBlogs[index] = updatedBlog;
        return newBlogs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else {
        return [updatedBlog, ...prev].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      }
    });
  }, []);

  useEffect(() => {
    // Fetch blogs
    const fetchBlogs = async () => {
      try {
        const response = await axios.get('/api/blogs');
        setBlogs(response.data);
      } catch (error) {
        console.error('Failed to fetch blogs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();

    // Socket.io real-time
    const newSocket = io();
    newSocket.emit('join', 'blogs');
    newSocket.on('blogUpdate', handleBlogUpdate);

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [handleBlogUpdate]);

  // Scroll progress tracking
  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        setScrollProgress(scrollPercent);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sort blogs
  const sortBlogs = (list) => {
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
  };

  // Filter and sort blogs
  const filteredAndSorted = sortBlogs(
    blogs.filter(b => !selectedCategory || b.category === selectedCategory)
  );

  const handleCategoryToggle = (cat) => {
    setSelectedCategory(prev => prev === cat ? null : cat);
  };

  if (showLoader || loading) {
    return <Loader />;
  }

  return (
    <div className="vt-bp-root" ref={containerRef}>
      <Navbar />
      
      {/* Animated scroll bar */}
      <div className="vt-bp-scroll-bar" style={{ width: `${scrollProgress}%` }} />

      <div className="vt-bp-header">
        <div className="vt-bp-header-content">
          <div className="vt-bp-stacked-title">
            <span className="vt-bp-stack-word vt-bp-word-1">{t('read') || 'READ'}</span>
            <span className="vt-bp-stack-word vt-bp-word-2">{t('learn') || 'LEARN'}</span>
            <span className="vt-bp-stack-word vt-bp-word-3">{t('grow') || 'GROW'}</span>
          </div>
          <p className="vt-bp-hero-subtitle">{t('blogsSubtitle') || 'Insights, stories, and technical deep dives'}</p>
        </div>
      </div>

      <div className="vt-bp-container">
        {/* Controls: Filter tabs & Sort */}
        <div className="vt-bp-controls">
          <div className="vt-bp-filter-group">
            <button
              className={`vt-bp-filter-btn ${!selectedCategory ? 'vt-active' : ''}`}
              onClick={() => setSelectedCategory(null)}
            >
              {t('all') || 'All'}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                className={`vt-bp-filter-btn ${selectedCategory === cat ? 'vt-active' : ''}`}
                onClick={() => handleCategoryToggle(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="vt-bp-sort-group">
            <label htmlFor="vt-sort-select" className="vt-bp-sort-label">
              <span className="vt-bp-sort-accent">//</span> {t('sort') || 'SORT'}
            </label>
            <div className="vt-bp-sort-control">
              <select
                id="vt-sort-select"
                className="vt-bp-sort-select"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="date-desc">{t('newest') || 'Newest'}</option>
                <option value="date-asc">{t('oldest') || 'Oldest'}</option>
                <option value="title-asc">A—Z</option>
                <option value="title-desc">Z—A</option>
              </select>
              <span className="vt-bp-sort-arrow">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </div>
          </div>
        </div>

        <div className="vt-bp-content-wrapper">
          {/* Blog grid */}
          {filteredAndSorted.length === 0 ? (
            <div className="vt-bp-empty-state">
              <p>{t('noBlogsCategory') || 'No blogs in this category yet, seems like owner did not post any blog.'}</p>
            </div>
          ) : (
            <div className="vt-bp-grid">
              {filteredAndSorted.map((blog, index) => (
                <BlogCard
                  key={blog._id}
                  blog={blog}
                  onUpdate={handleBlogUpdate}
                  onClick={() => setActiveBlog(blog)}
                  index={index}
                />
              ))}
            </div>
          )}

          {/* RIGHT COLUMN - Stats & indicators */}
          <aside className="vt-bp-sidebar">
            <div className="vt-bp-stat-card">
              <div className="vt-bp-stat-number">{blogs.length}</div>
              <div className="vt-bp-stat-label">{t('totalArticles') || 'Total'}</div>
            </div>

            <div className="vt-bp-stat-card">
              <div className="vt-bp-stat-number">{categories.length}</div>
              <div className="vt-bp-stat-label">{t('categories') || 'Categories'}</div>
            </div>

            <div className="vt-bp-stat-card">
              <div className="vt-bp-stat-number">{filteredAndSorted.length}</div>
              <div className="vt-bp-stat-label">{t('displayed') || 'Shown'}</div>
            </div>

            {/* Decorative line */}
            <div className="vt-bp-sidebar-line" />
          </aside>
        </div>
      </div>

      {/* Blog reader modal */}
      {activeBlog && (
        <div className="vt-bp-modal-overlay" onClick={() => setActiveBlog(null)}>
          <article className="vt-bp-modal" onClick={(e) => e.stopPropagation()}>
            <button className="vt-bp-modal-close" onClick={() => setActiveBlog(null)}>
              ✕
            </button>

            <div className="vt-bp-modal-header">
              <span className="vt-bp-modal-category">{activeBlog.category}</span>
              <h1 className="vt-bp-modal-title">{activeBlog.title}</h1>
              <time className="vt-bp-modal-date">
                {new Date(activeBlog.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>

            <div className="vt-bp-modal-content">
              {activeBlog.content}
            </div>
          </article>
        </div>
      )}
      <BackToTopButton className="fixed-backtotop" />
      <Footer />
      <div className="tab-nav-container">
        <TabNavigation />
      </div>
    </div>
  );
}

export default BlogsPage;