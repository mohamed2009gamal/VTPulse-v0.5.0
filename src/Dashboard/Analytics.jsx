// Analytics.jsx
import React, { useCallback, useMemo } from 'react';
import usePollingData from '../hooks/usePollingData';
import { apiCall } from '../services/api';
import { formatDateTime, formatDuration, formatNumber, formatRelativeTime, normalizePath } from './dashboardUtils';
import './styles/Analytics.css';

const initialAnalytics = {
  recentVisits: [], recentClicks: [], recentCookies: [],
  cookieStats: { accepted: 0, rejected: 0 },
  visitsByPath: {}, visitsByHour: [], clicksByElement: [],
  summary: { activeVisits: 0, clicksLastHour: 0, messagesToday: 0, trackedPages: 0 },
  lastUpdated: null
};

const normalizeAnalytics = (payload = {}) => ({
  ...initialAnalytics, ...payload,
  recentVisits: Array.isArray(payload.recentVisits) ? payload.recentVisits : initialAnalytics.recentVisits,
  recentClicks: Array.isArray(payload.recentClicks) ? payload.recentClicks : initialAnalytics.recentClicks,
  recentCookies: Array.isArray(payload.recentCookies) ? payload.recentCookies : initialAnalytics.recentCookies,
  visitsByPath: payload.visitsByPath && typeof payload.visitsByPath === 'object' ? payload.visitsByPath : initialAnalytics.visitsByPath,
  visitsByHour: Array.isArray(payload.visitsByHour) ? payload.visitsByHour : initialAnalytics.visitsByHour,
  clicksByElement: Array.isArray(payload.clicksByElement) ? payload.clicksByElement : initialAnalytics.clicksByElement,
  cookieStats: { ...initialAnalytics.cookieStats, ...(payload.cookieStats || {}) },
  summary: { ...initialAnalytics.summary, ...(payload.summary || {}) }
});

// Compact stat row
function StatRow({ label, value, meta }) {
  return (
    <div className="stat-row">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-meta">{meta}</span>
    </div>
  );
}

// Micro sparkline
function MicroSpark({ data, color = 'var(--an-primary)' }) {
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

// Mini bar for progress
function MiniBar({ value, max, color = 'var(--an-primary)' }) {
  const pct = max > 0 ? (value / max) * 100 : 0;
  return (
    <div className="mini-bar">
      <div className="mini-bar-fill" style={{ width: `${pct}%`, background: color }} />
    </div>
  );
}

// Hourly chart - vertical bars
function HourlyChart({ data, maxCount }) {
  return (
    <div className="hourly-chart">
      {data.map((entry) => {
        const pct = maxCount > 0 ? (entry.count / maxCount) * 100 : 0;
        const isPeak = pct === 100;
        return (
          <div className="hourly-bar-item" key={entry.hour}>
            <div className="hourly-bar-track">
              <div className={`hourly-bar-fill ${isPeak ? 'peak' : ''}`} style={{ height: `${pct}%` }} />
            </div>
            <span className="hourly-bar-label">
              {new Date(entry.hour).toLocaleTimeString([], { hour: 'numeric', hour12: true })}
            </span>
            <span className="hourly-bar-value">{formatNumber(entry.count)}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Analytics() {
  const loadAnalytics = useCallback(async () => {
    try {
      const payload = await apiCall('/dashboard/analytics');
      return normalizeAnalytics(payload);
    } catch (err) {
      if (err?.status === 401) { window.location.href = '/admin'; return initialAnalytics; }
      throw err;
    }
  }, []);

  const { data, loading, refreshing, error, lastUpdated, refresh } = usePollingData(loadAnalytics, {
    initialData: initialAnalytics, interval: 8000
  });

  const analytics = normalizeAnalytics(data);

  const topPaths = useMemo(() =>
    Object.entries(analytics.visitsByPath)
      .map(([path, stats]) => ({ path, count: stats.count, totalTime: stats.totalTime }))
      .sort((left, right) => right.count - left.count)
      .slice(0, 8),
    [analytics.visitsByPath]
  );

  const busiestHour = useMemo(() => {
    if (!analytics.visitsByHour.length) return null;
    return analytics.visitsByHour.reduce((max, current) => (current.count > max.count ? current : max), analytics.visitsByHour[0]);
  }, [analytics.visitsByHour]);

  const maxHourCount = Math.max(...analytics.visitsByHour.map((item) => item.count), 1);
  const maxPathCount = Math.max(...topPaths.map(p => p.count), 1);
  const maxClickCount = Math.max(...analytics.clicksByElement.map(c => c.count), 1);

  const demoSpark = [12, 19, 15, 25, 22, 30, 28, 35, 42, 38, 45, 52, 48, 55, 62, 58, 65, 72, 68, 75];

  const statusText = refreshing ? 'SYNC' : 'LIVE';

  return (
    <div className="analytics-alt">
      {/* System bar */}
      <header className="system-bar">
        <div className="system-left">
          <span className="system-id">VTPULSE://ANALYTICS</span>
          <span className={`system-ping ${refreshing ? 'syncing' : ''}`}>
            <span className="ping-dot" />
            {statusText}
          </span>
        </div>
        <div className="system-right">
          <span className="system-time">{formatRelativeTime(lastUpdated || analytics.lastUpdated)}</span>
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
          <span className="error-code">ERR_002</span>
          <span className="error-msg">{error}</span>
        </div>
      )}

      {/* Metric strip */}
      <section className="metric-strip">
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">ACT</span>
            <MicroSpark data={demoSpark} />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(analytics.summary.activeVisits)}</span>
            <span className="strip-delta">Active visitors</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">CLK</span>
            <MicroSpark data={demoSpark.map(v => v * 0.8)} color="var(--an-secondary)" />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(analytics.summary.clicksLastHour)}</span>
            <span className="strip-delta">Clicks this hour</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell">
          <div className="strip-header">
            <span className="strip-code">PGS</span>
            <MicroSpark data={demoSpark.map(v => v * 0.3)} color="var(--an-accent)" />
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : formatNumber(analytics.summary.trackedPages)}</span>
            <span className="strip-delta">Tracked pages</span>
          </div>
        </div>
        <div className="strip-divider" />
        <div className="strip-cell strip-cell-wide">
          <div className="strip-header">
            <span className="strip-code">CKI</span>
            <span className="strip-sub">Consent ratio</span>
          </div>
          <div className="strip-body">
            <span className="strip-value">{loading ? '---' : `${formatNumber(analytics.cookieStats.accepted)}`}</span>
            <span className="strip-delta strip-delta-live">
              <MiniBar 
                value={analytics.cookieStats.accepted} 
                max={analytics.cookieStats.accepted + analytics.cookieStats.rejected} 
                color="var(--an-secondary)" 
              />
              {formatNumber(analytics.cookieStats.rejected)} rejected
            </span>
          </div>
        </div>
      </section>

      {/* Two column layout */}
      <div className="data-columns">
        {/* Page Traffic */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">01</span>
            <h2 className="column-title">PAGE TRAFFIC</h2>
            <span className="column-count">{topPaths.length}</span>
          </div>
          <div className="column-body">
            {topPaths.length === 0 ? (
              <div className="column-empty">No traffic data</div>
            ) : (
              <div className="data-table">
                <div className="table-head">
                  <span>Path</span>
                  <span>Visits</span>
                  <span>Bar</span>
                </div>
                {topPaths.map((entry) => (
                  <div className="table-row" key={entry.path}>
                    <span className="table-cell table-cell-main">{normalizePath(entry.path)}</span>
                    <span className="table-cell table-cell-num">{formatNumber(entry.count)}</span>
                    <span className="table-cell table-cell-bar">
                      <MiniBar value={entry.count} max={maxPathCount} />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Click Hotspots */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">02</span>
            <h2 className="column-title">CLICK HOTSPOTS</h2>
            <span className="column-count">{analytics.clicksByElement.length}</span>
          </div>
          <div className="column-body">
            {analytics.clicksByElement.length === 0 ? (
              <div className="column-empty">No click data</div>
            ) : (
              <div className="data-table">
                <div className="table-head">
                  <span>Element</span>
                  <span>Clicks</span>
                  <span>Bar</span>
                </div>
                {analytics.clicksByElement.slice(0, 8).map((entry) => (
                  <div className="table-row" key={entry.element}>
                    <span className="table-cell table-cell-main">{entry.element}</span>
                    <span className="table-cell table-cell-num">{formatNumber(entry.count)}</span>
                    <span className="table-cell table-cell-bar">
                      <MiniBar value={entry.count} max={maxClickCount} color="var(--an-accent)" />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Hourly & Cookies */}
      <div className="data-columns">
        {/* Hourly Chart */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">03</span>
            <h2 className="column-title">HOURLY TRAFFIC</h2>
            <span className="column-count">{analytics.visitsByHour.length}</span>
          </div>
          <div className="column-body">
            {analytics.visitsByHour.length === 0 ? (
              <div className="column-empty">No hourly data</div>
            ) : (
              <HourlyChart data={analytics.visitsByHour} maxCount={maxHourCount} />
            )}
          </div>
        </section>

        {/* Cookie Events */}
        <section className="data-column">
          <div className="column-header">
            <span className="column-id">04</span>
            <h2 className="column-title">COOKIE EVENTS</h2>
            <span className="column-count">{analytics.recentCookies.length}</span>
          </div>
          <div className="column-body">
            {analytics.recentCookies.length === 0 ? (
              <div className="column-empty">No cookie events</div>
            ) : (
              <div className="data-list">
                {analytics.recentCookies.slice(0, 8).map((entry) => (
                  <div className="data-list-item" key={entry._id}>
                    <span className={`status-dot ${entry.status === 'accepted' ? 'green' : 'red'}`} />
                    <span className="list-label">{entry.status === 'accepted' ? 'Accepted' : 'Rejected'}</span>
                    <span className="list-time">{formatRelativeTime(entry.createdAt)}</span>
                    <span className={`list-badge ${entry.status === 'accepted' ? 'badge-green' : 'badge-red'}`}>
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Full width: Recent Activity */}
      <section className="data-block">
        <div className="block-header">
          <span className="block-id">05</span>
          <h2 className="block-title">RECENT ACTIVITY</h2>
        </div>
        <div className="block-body">
          <div className="activity-columns">
            {/* Recent Visits */}
            <div className="activity-col">
              <div className="activity-col-header">
                <span className="activity-col-id">05A</span>
                <h3 className="activity-col-title">VISITS</h3>
              </div>
              {analytics.recentVisits.length === 0 ? (
                <div className="column-empty">No visits</div>
              ) : (
                <div className="data-list">
                  {analytics.recentVisits.slice(0, 6).map((visit) => (
                    <div className="data-list-item" key={visit._id}>
                      <span className="timeline-dot" />
                      <span className="list-label">{normalizePath(visit.path)}</span>
                      <span className="list-time">{formatDuration(visit.timeSpent)}</span>
                      <span className="list-meta">{formatRelativeTime(visit.createdAt)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Clicks */}
            <div className="activity-col">
              <div className="activity-col-header">
                <span className="activity-col-id">05B</span>
                <h3 className="activity-col-title">CLICKS</h3>
              </div>
              {analytics.recentClicks.length === 0 ? (
                <div className="column-empty">No clicks</div>
              ) : (
                <div className="data-list">
                  {analytics.recentClicks.slice(0, 6).map((click) => (
                    <div className="data-list-item" key={click._id}>
                      <span className="timeline-dot click" />
                      <span className="list-label">{click.element || 'Unknown'}</span>
                      <span className="list-time">{normalizePath(click.path)}</span>
                      <span className="list-meta">{formatRelativeTime(click.createdAt)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}