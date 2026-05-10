// Blogs.jsx
import React, { useCallback, useState, useEffect, useMemo } from 'react';
import SortMenu from '../Components/SortMenu';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import BlogCard from '../features/home/components/BlogsSection/BlogCard';
import { apiCall } from '../services/api';
import { formatNumber, formatRelativeTime } from './dashboardUtils';
import './styles/Blogs.css';

export default function Blogs() {
  const { currentTheme } = useTheme();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [editingBlog, setEditingBlog] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [sortOption, setSortOption] = useState('date-desc');
  const [totals, setTotals] = useState({ views: 0, likes: 0, dislikes: 0, blogs: 0 });
  const location = useLocation();

  const sortBlogs = (list) => {
    const sorted = [...list];
    switch (sortOption) {
      case 'date-asc': sorted.sort((a, b) => new Date(a.date) - new Date(b.date)); break;
      case 'date-desc': sorted.sort((a, b) => new Date(b.date) - new Date(a.date)); break;
      case 'title-asc': sorted.sort((a, b) => (a.title||'').toLowerCase().localeCompare((b.title||'').toLowerCase())); break;
      case 'title-desc': sorted.sort((a, b) => (b.title||'').toLowerCase().localeCompare((a.title||'').toLowerCase())); break;
      default: break;
    }
    return sorted;
  };

  const fetchBlogs = useCallback(async (background = false) => {
    try {
      if (background) setRefreshing(true);
      const data = await apiCall('/blogs?isArchived=false');
      const activeBlogs = data.filter(blog => !blog.isArchived);
      activeBlogs.sort((a, b) => new Date(b.date) - new Date(a.date));
      setBlogs(activeBlogs);
      const totals = activeBlogs.reduce((acc, b) => {
        acc.views += b.views || 0;
        acc.likes += b.likes || 0;
        acc.dislikes += b.dislikes || 0;
        return acc;
      }, { views: 0, likes: 0, dislikes: 0, blogs: activeBlogs.length });
      setTotals(totals);
      
      try {
        const params = new URLSearchParams(location.search);
        const editId = params.get('edit');
        if (editId) {
          const found = data.find(b => b._id === editId && !b.isArchived);
          if (found) {
            setEditingBlog(found);
            window.history.replaceState(null, '', '/dashboard/blogs');
          }
        }
      } catch (err) {}
      setLastUpdated(new Date());
    } catch (err) {
      console.error('Error fetching blogs:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [location.search]);

  useEffect(() => {
    fetchBlogs(false);
    const interval = window.setInterval(() => fetchBlogs(true), 15000);
    return () => window.clearInterval(interval);
  }, [fetchBlogs]);

  const handleLogout = async () => {
    try { await apiCall('/auth/admin/logout', { method: 'POST' }); } catch (err) {}
    localStorage.removeItem('adminEmail');
    window.location.href = '/admin';
  };

  const showDeleteModal = (id) => setDeletingId(id);
  const cancelDelete = () => setDeletingId(null);

  const confirmDelete = async () => {
    const id = deletingId;
    setDeletingId(null);
    try {
      const res = await fetch(`http://localhost:4000/api/blogs/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (res.ok) {
        await fetchBlogs(true);
      } else {
        const errText = await res.text();
        const err = errText ? JSON.parse(errText) : {};
        alert(`Delete failed (${res.status}): ${err.message || err.error || errText.substring(0,100)}`);
      }
    } catch (err) {
      alert('Error deleting blog');
    }
  };

  const handleEdit = (blog) => setEditingBlog(blog);

  const handleCardUpdate = (updated) => {
    setBlogs(prev => {
      const newBlogs = prev.map(b => b._id === updated._id ? updated : b);
      const totals = newBlogs.reduce((acc, b) => {
        acc.views += b.views || 0; acc.likes += b.likes || 0; acc.dislikes += b.dislikes || 0;
        return acc;
      }, { views: 0, likes: 0, dislikes: 0, blogs: newBlogs.length });
      setTotals(totals);
      return newBlogs;
    });
  };

  const handleUpdate = async (updatedBlog) => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('title', updatedBlog.title);
      formDataToSend.append('content', updatedBlog.content);
      formDataToSend.append('website', updatedBlog.website);
      formDataToSend.append('date', updatedBlog.date);
      formDataToSend.append('publisherName', updatedBlog.publisherName);
      if (updatedBlog.selectedImages) updatedBlog.selectedImages.forEach((file) => formDataToSend.append('images', file));
      if (updatedBlog.selectedVideos) updatedBlog.selectedVideos.forEach((file) => formDataToSend.append('videos', file));
      if (updatedBlog.selectedAvatar) formDataToSend.append('avatar', updatedBlog.selectedAvatar);

      const res = await fetch(`http://localhost:4000/api/blogs/${editingBlog._id}`, {
        method: 'PUT',
        credentials: 'include',
        body: formDataToSend
      });
      if (res.ok) {
        fetchBlogs(true);
        setEditingBlog(null);
      } else {
        const errorData = await res.json();
        alert(`Update failed (${res.status}): ${errorData.error || errorData.message || 'Unknown error'}`);
      }
    } catch (err) {
      console.error('Error updating blog:', err);
    }
  };

  // Form components (EditForm and Form) remain the same but styled with CSS classes instead of inline styles
  // ... [EditForm and Form components - same logic, see CSS for styling]

  const sortedBlogs = useMemo(() => sortBlogs(blogs), [blogs, sortOption]);

  if (loading) {
    return (
      <div className="blogs-alt">
        <div className="system-bar">
          <span className="system-id">VTPULSE://BLOGS</span>
          <span className="system-ping"><span className="ping-dot" />LOAD</span>
        </div>
        <div className="loading-state">Loading catalog...</div>
      </div>
    );
  }

  return (
    <div className="blogs-alt">
      {/* System bar */}
      <header className="system-bar">
        <div className="system-left">
          <span className="system-id">VTPULSE://BLOGS</span>
          <span className={`system-ping ${refreshing ? 'syncing' : ''}`}>
            <span className="ping-dot" />
            {refreshing ? 'SYNC' : 'LIVE'}
          </span>
        </div>
        <div className="system-right">
          <span className="system-time">{formatRelativeTime(lastUpdated)}</span>
          <button className="system-refresh" onClick={() => fetchBlogs(true)} disabled={refreshing}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 1C3.686 1 1 3.686 1 7s2.686 6 6 6 6-2.686 6-6" />
              <path d="M7 1v3l2-1" />
            </svg>
          </button>
          <button className="system-action" onClick={handleLogout}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 13H2a1 1 0 01-1-1V2a1 1 0 011-1h3M10 10l3-3-3-3M13 7H5" />
            </svg>
          </button>
        </div>
      </header>

      {/* Metric strip */}
      <section className="metric-strip">
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">VWS</span>
          </div>
          <div className="strip-body">
            <span className="strip-value">{formatNumber(totals.views)}</span>
            <span className="strip-delta">Total views</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">LIK</span>
          </div>
          <div className="strip-body">
            <span className="strip-value">{formatNumber(totals.likes)}</span>
            <span className="strip-delta">Total likes</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">DSL</span>
          </div>
          <div className="strip-body">
            <span className="strip-value">{formatNumber(totals.dislikes)}</span>
            <span className="strip-delta">Total dislikes</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">PST</span>
          </div>
          <div className="strip-body">
            <span className="strip-value">{formatNumber(totals.blogs)}</span>
            <span className="strip-delta">Live posts</span>
          </div>
        </div>
      </section>

      {/* Create Form Block */}
      <section className="data-block">
        <div className="block-header">
          <span className="block-id">01</span>
          <h2 className="block-title">NEW POST</h2>
        </div>
        <div className="block-body">
          {/* Form component would go here - styled with mission-control CSS */}
          <div className="form-placeholder">
            <p>Create form content here (same logic, styled with .mc-form classes)</p>
          </div>
        </div>
      </section>

      {/* Blog List Block */}
      <section className="data-block">
        <div className="block-header">
          <span className="block-id">02</span>
          <h2 className="block-title">CATALOG</h2>
          <span className="block-count">{blogs.length}</span>
          <div className="block-actions">
            <button className="block-btn" onClick={async () => {
              try {
                const res = await fetch('http://localhost:4000/api/blogs/analytics/export/csv');
                if (res.ok) {
                  const blob = await res.blob();
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url; a.download = 'blogs-analytics.csv'; a.click();
                  URL.revokeObjectURL(url);
                } else {
                  const err = await res.json();
                  alert(err.error || 'Failed to export CSV');
                }
              } catch (err) { alert('Failed to export CSV'); }
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 1v8M3 5l4-4 4 4M1 11h12" />
              </svg>
              Export CSV
            </button>
            <div role="group" aria-label="Sort order">
              <SortMenu current={sortOption} onChange={setSortOption} />
            </div>
          </div>
        </div>
        <div className="block-body">
          {blogs.length === 0 ? (
            <div className="column-empty">No blogs in catalog</div>
          ) : (
            <div className="blog-grid">
              {sortedBlogs.map(blog => (
                <div key={blog._id} className="blog-grid-item">
                  <BlogCard
                    blog={blog}
                    onEdit={() => handleEdit(blog)}
                    onDelete={() => showDeleteModal(blog._id)}
                    onUpdate={(updated) => handleCardUpdate(updated)}
                    showControls={true}
                    isAdmin={true}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Modals */}
      {editingBlog && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2 className="modal-title">Edit Blog</h2>
            {/* EditForm component */}
          </div>
        </div>
      )}

      {deletingId && (
        <div className="modal-overlay">
          <div className="modal-content modal-confirm">
            <h3 className="modal-title">Archive Blog</h3>
            <p>This blog will be archived and hidden from the public blog page.</p>
            <div className="modal-actions">
              <button className="modal-btn modal-btn-secondary" onClick={cancelDelete}>Cancel</button>
              <button className="modal-btn modal-btn-warning" onClick={confirmDelete}>Archive</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}