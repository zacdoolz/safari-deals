import React from 'react';
import { useSafariDeals } from '../store/SafariDealsContext.jsx';

export default function TopBar() {
  const {
    searchQuery,
    setSearchQuery,
    setAccountSheetOpen,
    pendingEnquiriesCount,
    setActiveBottomTab
  } = useSafariDeals();

  return (
    <header className="top-bar" aria-label="Top navigation bar">
      <button
        type="button"
        className="avatar-btn"
        aria-label="Open account sheet"
        data-testid="avatar-button"
        onClick={() => setAccountSheetOpen(true)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#2B7DE9" strokeWidth="1.6" strokeOpacity="0.88" />
          <path
            d="M8.5 8.5H15.5L8.5 15.5H15.5"
            stroke="#2B7DE9"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5" stroke="#2B7DE9" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      </button>

      <label className="search-pill" aria-label="Search lodges or regions">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="#5E5E5E" strokeWidth="2.1" />
          <path d="M16.5 16.5L21 21" stroke="#5E5E5E" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          placeholder="Search"
          value={searchQuery}
          data-testid="top-search-input"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery ? (
          <button
            type="button"
            className="search-clear-btn"
            aria-label="Clear search"
            onClick={() => setSearchQuery('')}
          >
            ×
          </button>
        ) : null}
      </label>

      <button
        type="button"
        className="bell-btn"
        aria-label="Pending booking notifications"
        data-testid="bell-button"
        onClick={() => setActiveBottomTab('calendar')}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#111111" aria-hidden="true">
          <path d="M12 3a6 6 0 0 0-6 6v3.6l-1.45 2.42A1 1 0 0 0 5.4 16.5h13.2a1 1 0 0 0 .85-1.48L18 12.6V9a6 6 0 0 0-6-6Zm0 18a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 21Z" />
        </svg>
        {pendingEnquiriesCount > 0 ? <span className="bell-dot" aria-hidden="true" /> : null}
      </button>
    </header>
  );
}
