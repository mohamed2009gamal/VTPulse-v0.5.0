import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import "./BlogCard.css";

// Job/Category icon SVGs
const JobIcons = {
  developer: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  designer: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/>
    </svg>
  ),
  engineer: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  manager: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
    </svg>
  ),
  writer: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
    </svg>
  ),
  default: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square">
      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/>
    </svg>
  ),
};

const getJobIcon = (job) => {
  if (!job) return JobIcons.default;
  const j = job.toLowerCase();
  if (j.includes("dev") || j.includes("code") || j.includes("software") || j.includes("frontend") || j.includes("backend")) return JobIcons.developer;
  if (j.includes("design") || j.includes("ui") || j.includes("ux") || j.includes("creative")) return JobIcons.designer;
  if (j.includes("engineer") || j.includes("architect")) return JobIcons.engineer;
  if (j.includes("manager") || j.includes("lead") || j.includes("director")) return JobIcons.manager;
  if (j.includes("writer") || j.includes("author") || j.includes("content")) return JobIcons.writer;
  return JobIcons.default;
};

const BlogCard = ({
  blog,
  activeBlog,
  setActiveBlog,
  onCategoryClick,
  isHighlighted = false,
  index = 0
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-60px" });

  const getImageUrl = () => {
    if (blog.images && Array.isArray(blog.images) && blog.images.length > 0) {
      const img = blog.images[0];
      if (img.startsWith("http")) return img;
      if (img.startsWith("/uploads")) return img;
      if (img.startsWith("/")) return `/uploads${img}`;
      return `/uploads/${img}`;
    }

    if (blog.image) {
      if (blog.image.startsWith("http")) return blog.image;
      if (blog.image.startsWith("/uploads")) return blog.image;
      if (blog.image.startsWith("/")) return `/uploads${blog.image}`;
      return `/uploads/${blog.image}`;
    }

    if (blog.coverImage) {
      if (blog.coverImage.startsWith("http")) return blog.coverImage;
      return `/uploads/${blog.coverImage}`;
    }

    if (blog.thumbnail) {
      if (blog.thumbnail.startsWith("http")) return blog.thumbnail;
      return `/uploads/${blog.thumbnail}`;
    }

    return "/Logo.png";
  };

  const mainImage = getImageUrl();

  const formatDateTime = (d) => {
    if (!d) return "";
    const date = new Date(d);
    return date.toLocaleDateString("en-US", { 
      month: "short", 
      day: "numeric", 
      year: "numeric" 
    }).toUpperCase();
  };

  const ownerName = "MOHAMED";
  const ownerAvatar = blog.owner?.avatar || blog.publisher?.avatar || null;
  const ownerJob = blog.owner?.job || blog.publisher?.job || blog.job || "OWNER";
  const jobIcon = getJobIcon(ownerJob);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 50, scale: 0.95 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={`vt-blog-card ${isHighlighted ? "vt-highlighted" : ""} ${isHovered ? "vt-hovered" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-index={index}
    >
      {/* Image Frame */}
      <div className="vt-card-image-frame">
        {!imageLoaded && (
          <div className="vt-image-skeleton">
            <motion.div 
              className="vt-skeleton-shimmer"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        )}

        <motion.img
          className="vt-card-image"
          src={mainImage}
          alt={`${blog.title || "Blog"} cover`}
          onLoad={() => { setImageLoaded(true); setImageError(false); }}
          onError={() => { setImageError(true); setImageLoaded(true); }}
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{ opacity: imageLoaded ? 1 : 0 }}
        />

        {imageError && (
          <div className="vt-image-error">
            <span className="vt-error-icon">◫</span>
            <span className="vt-error-text">NO IMAGE</span>
          </div>
        )}

        <motion.div 
          className="vt-image-overlay"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Category Badge */}
        {blog.category && (
          <motion.button
            className="vt-category-badge"
            onClick={() => onCategoryClick && onCategoryClick(blog.category)}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="vt-badge-text">{blog.category.toUpperCase()}</span>
            <span className="vt-badge-line" />
          </motion.button>
        )}

        {/* Index Number */}
        <div className="vt-index-number">
          {String(index + 1).padStart(2, "0")}
        </div>
      </div>

      {/* Content */}
      <div className="vt-card-content">
        {/* Meta */}
        <div className="vt-meta-row">
          <span className="vt-meta-date">
            {formatDateTime(blog.date || blog.createdAt)}
          </span>
          {blog.readTime && (
            <span className="vt-meta-readtime">
              {blog.readTime} MIN
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="vt-card-title">
          <span className="vt-title-accent">//</span>
          {" "}{blog.title || "UNTITLED"}
        </h3>

        {/* Description */}
        <p className="vt-card-description">
          {blog.content ? `${blog.content.substring(0, 140)}...` : "No description available."}
        </p>

        {/* Author Strip */}
        <div className="vt-author-strip">
          <div className="vt-author-avatar">
            {ownerAvatar ? (
              <img 
                src={ownerAvatar && ownerAvatar.startsWith && ownerAvatar.startsWith("http") ? ownerAvatar : (ownerAvatar ? (ownerAvatar.startsWith("/") ? ownerAvatar : `/uploads${ownerAvatar}`) : '/Logo.png')}
                alt="Author" 
                onError={(e) => (e.target.style.display = "none")} 
              />
            ) : (
              <div className="vt-avatar-fallback">
                {ownerName.charAt(0)}
              </div>
            )}
          </div>
          <div className="vt-author-info">
            <span className="vt-author-name">{ownerName}</span>
            <span className="vt-author-role">{ownerJob.toUpperCase()}</span>
          </div>
          <div className="vt-author-line" />
        </div>

        {/* Divider */}
        <div className="vt-hard-divider" />

        {/* Actions */}
        <div className="vt-actions-row">
          <motion.div
            className="vt-action-btn vt-job-btn"
            whileHover={{ y: -3 }}
            title={`Role: ${ownerJob}`}
          >
            {jobIcon}
          </motion.div>

          <div className="vt-stat-group">
            <div className="vt-stat-item" title={`${blog.views || 0} Views`}>
              <span className="vt-stat-icon">◈</span>
              <span className="vt-stat-count">{blog.views || 0}</span>
            </div>
            <div className="vt-stat-item" title={`${blog.reads || 0} Reads`}>
              <span className="vt-stat-icon vt-stat-icon-reads">◉</span>
              <span className="vt-stat-count">{blog.reads || 0}</span>
            </div>
          </div>

          <div className="vt-actions-spacer" />

          <motion.button
            className="vt-read-btn"
            onClick={() => setActiveBlog(blog)}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="vt-read-text">READ</span>
            <span className="vt-read-arrow">→</span>
          </motion.button>
        </div>
      </div>

      {/* Corner Accent */}
      <div className="vt-corner-accent" />
      
      {/* Side Accent Line */}
      <div className={`vt-side-accent ${isHovered ? "vt-side-active" : ""}`} />
    </motion.article>
  );
};

export default BlogCard;