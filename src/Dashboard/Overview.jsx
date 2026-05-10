import React, { useCallback, useEffect, useRef, useState } from 'react';
import usePollingData from '../hooks/usePollingData';
import { apiCall } from '../services/api';
import { formatDateTime, formatDuration, formatNumber, formatRelativeTime } from './dashboardUtils';
import './styles/OverView.css';

const initialOverview = {
  visits: 0, clicks: 0, messages: 0, cookiesAccepted: 0, cookiesRejected: 0,
  totalTimeSpent: 0,
  live: { activeVisits: 0, clicksLastHour: 0, visitsToday: 0, messagesToday: 0 },
  topPaths: [], recentMessages: [], lastUpdated: null
};

const normalizeOverview = (payload = {}) => ({
  ...initialOverview, ...payload,
  live: { ...initialOverview.live, ...(payload.live || {}) },
  topPaths: Array.isArray(payload.topPaths) ? payload.topPaths : initialOverview.topPaths,
  recentMessages: Array.isArray(payload.recentMessages) ? payload.recentMessages : initialOverview.recentMessages
});

// Compact stat row component
function StatRow({ label, value, change, unit = '' }) {
  const isPositive = change > 0;
  const isNegative = change < 0;
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}{unit}</span>
      {change !== 0 && (
        <span className={`stat-change ${isPositive ? 'up' : isNegative ? 'down' : ''}`}>
          {isPositive ? '▲' : isNegative ? '▼' : '•'} {Math.abs(change)}
        </span>
      )}
    </div>
  );
}

// Mini sparkline using CSS gradients
function MicroSpark({ data, color = 'var(--ov-primary)' }) {
  if (!data || data.length < 2) return <div className="micro-spark empty" />;
  const max = Math.max(...data, 1);
  const points = data.map(v => (v / max) * 100).join('% 100%, ');
  return (
    <div 
      className="micro-spark" 
      style={{ 
        backgroundImage: `linear-gradient(to right, ${color} ${points} 100% 100%)`,
        backgroundSize: `${100 / (data.length - 1)}% 100%`
      }} 
    />
  );
}

export default function Overview() {
  const loadOverview = useCallback(async () => {
    try {
      const payload = await apiCall('/dashboard/overview');
      return normalizeOverview(payload);
    } catch (err) {
      if (err?.status === 401) { window.location.href = '/admin'; return initialOverview; }
      throw err;
    }
  }, []);

  const { data, loading, refreshing, error, lastUpdated, refresh } = usePollingData(loadOverview, {
    initialData: initialOverview, interval: 3000
  });

  const overview = normalizeOverview(data);
  const totalCookies = overview.cookiesAccepted + overview.cookiesRejected;
  const acceptRate = totalCookies > 0 ? Math.round((overview.cookiesAccepted / totalCookies) * 100) : 0;

  const demoSpark = [12, 19, 15, 25, 22, 30, 28, 35, 42, 38, 45, 52, 48, 55, 62, 58, 65, 72, 68, 75];

  return (
    <div className="overview-alt">
      {/* Top bar - system status */}
      <header className="system-bar">
        <div className="system-left">
          <span className="system-id">VTPULSE://OVERVIEW</span>
          <span className={`system-ping ${refreshing ? 'syncing' : ''}`}>
            <span className="ping-dot" />
            {refreshing ? 'SYNC' : 'LIVE'}
          </span>
        </div>
        <div className="system-right">
          <span className="system-time">{formatRelativeTime(lastUpdated || overview.lastUpdated)}</span>
          <button className="system-refresh" onClick={() => refresh(true)} disabled={refreshing} aria-label="Refresh">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 1C3.686 1 1 3.686 1 7s2.686 6 6 6 6-2.686 6-6" />
              <path d="M7 1v3l2-1" />
            </svg>
          </button>
        </div>
      </header>

      {error && (
        <div className="system-error">
          <span className="error-code">ERR_001</span>
          <span className="error-msg">{error}</span>
        </div>
      )}

      {/* Main metrics - horizontal strip */}
      <section className="metric-strip">
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">VIS</span>
            <MicroSpark data={demoSpark} />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(overview.visits)}</span>
            <span className="strip-delta">+{formatNumber(overview.live.visitsToday)} today</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">CLK</span>
            <MicroSpark data={demoSpark.map(v => v * 0.8)} color="var(--ov-secondary)" />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(overview.clicks)}</span>
            <span className="strip-delta">+{formatNumber(overview.live.clicksLastHour)} hr</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">MSG</span>
            <MicroSpark data={demoSpark.map(v => v * 0.4)} color="var(--ov-accent)" />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(overview.messages)}</span>
            <span className="strip-delta">+{formatNumber(overview.live.messagesToday)} today</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">CKI</span>
            <div className="mini-bar">
              <div className="mini-bar-fill" style={{ width: `${acceptRate}%` }} />
            </div>
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : `${acceptRate}%`}</span>
            <span className="strip-delta">{formatNumber(totalCookies)} total</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell strip-cell-wide">
          <div className="strip-header">
            <span className="strip-code">ENG</span>
            <span className="strip-sub">Active sessions</span>
          </div>
          <div className="strip-body">
            <span className="strip-value strip-value-time">{loading ? '--:--' : formatDuration(overview.totalTimeSpent)}</span>
            <span className="strip-delta strip-delta-live">
              <span className="live-blink" />
              {formatNumber(overview.live.activeVisits)} active
            </span>
          </div>
        </div>
      </section>

      {/* Two column layout */}
      <div className="data-columns">
        {/* Left: Activity log */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">01</span>
            <h2 className="column-title">LIVE PULSE</h2>
            <span className="column-count">{formatNumber(overview.live.activeVisits)}</span>
          </div>
          <div className="column-body">
            <StatRow label="Active Visitors" value={formatNumber(overview.live.activeVisits)} change={0} />
            <StatRow label="Visits Today" value={formatNumber(overview.live.visitsToday)} change={0} />
            <StatRow label="Clicks This Hour" value={formatNumber(overview.live.clicksLastHour)} change={0} />
            <StatRow label="Messages Today" value={formatNumber(overview.live.messagesToday)} change={0} />
          </div>
        </section>

        {/* Right: Top Paths */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">02</span>
            <h2 className="column-title">TOP PATHS</h2>
            <span className="column-count">{overview.topPaths.length}</span>
          </div>
          <div className="column-body">
            {overview.topPaths.length === 0 ? (
              <div className="column-empty">No traffic data</div>
            ) : (
              <div className="path-table">
                <div className="path-thead">
                  <span>Path</span>
                  <span>Visits</span>
                  <span>Bar</span>
                </div>
                {(() => {
                  const maxCount = Math.max(...overview.topPaths.map(p => p.count), 1);
                  return overview.topPaths.slice(0, 6).map((entry, i) => (
                    <div className="path-tr" key={entry.path}>
                      <span className="path-td path-name">{entry.path || '/'}</span>
                      <span className="path-td path-count">{formatNumber(entry.count)}</span>
                      <span className="path-td path-bar">
                        <span className="path-bar-fill" style={{ width: `${(entry.count / maxCount) * 100}%` }} />
                      </span>
                    </div>
                  ));
                })()}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Full width: Recent Messages */}
      <section className="data-block">
        <div className="block-header">
          <span className="block-id">03</span>
          <h2 className="block-title">RECENT MESSAGES</h2>
          <span className="block-count">{overview.recentMessages.length}</span>
        </div>
        <div className="block-body">
          {overview.recentMessages.length === 0 ? (
            <div className="block-empty">No messages in queue</div>
          ) : (
            <div className="msg-table">
              <div className="msg-thead">
                <span>Sender</span>
                <span>Contact</span>
                <span>Company</span>
                <span>Time</span>
                <span>Status</span>
              </div>
              {overview.recentMessages.slice(0, 5).map((msg) => {
                const sender = `${msg.firstName || ''} ${msg.lastName || ''}`.trim() || msg.name || msg.email;
                const hasReplies = msg.replies?.length > 0;
                return (
                  <div className="msg-tr" key={`${msg.email}-${msg.createdAt}`}>
                    <span className="msg-td msg-sender">
                      <span className="sender-avatar">{sender.charAt(0).toUpperCase()}</span>
                      <span className="sender-name">{sender}</span>
                    </span>
                    <span className="msg-td msg-email">{msg.email}</span>
                    <span className="msg-td msg-company">{msg.company || '—'}</span>
                    <span className="msg-td msg-time">{formatRelativeTime(msg.createdAt)}</span>
                    <span className="msg-td msg-status">
                      <span className={`status-tag ${hasReplies ? 'replied' : 'pending'}`}>
                        {hasReplies ? `${msg.replies.length}↵` : '...'}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}