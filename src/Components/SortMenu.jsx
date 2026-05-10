import React from "react";
import "./Style.css";

const SortMenu = ({ current, onChange }) => {
  return (
    <div className="vt-sort-wrapper">
      <label className="vt-sort-label" htmlFor="sort-select">
        <span className="vt-sort-label-accent">//</span> SORT BY
      </label>
      <div className="vt-sort-control">
        <select
          id="sort-select"
          className="vt-sort-select"
          value={current}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="date-desc">NEWEST FIRST</option>
          <option value="date-asc">OLDEST FIRST</option>
          <option value="title-asc">TITLE A → Z</option>
          <option value="title-desc">TITLE Z → A</option>
        </select>
        <span className="vt-sort-arrow">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" strokeLinejoin="miter">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default SortMenu;