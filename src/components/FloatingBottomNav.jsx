import React from 'react';
import { useSafariDeals } from '../store/SafariDealsContext.jsx';

export default function FloatingBottomNav() {
  const { activeBottomTab, setActiveBottomTab, pendingEnquiriesCount } = useSafariDeals();

  const navItems = [
    {
      id: 'home',
      label: 'Home',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 3.2 3 10.6V20a1 1 0 0 0 1 1h5.5v-6h5v6H20a1 1 0 0 0 1-1v-9.4L12 3.2Z" />
        </svg>
      )
    },
    {
      id: 'search',
      label: 'Search',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <circle cx="11" cy="11" r="6.8" />
          <path d="M16.2 16.2 21 21" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="16.5" rx="3" />
          <path d="M8 2.5v4M16 2.5v4M3 9.5h18" strokeLinecap="round" />
        </svg>
      )
    }
  ];

  return (
    <nav className="floating-nav-wrap" aria-label="Bottom navigation">
      <div className="floating-nav-pill">
        {navItems.map((item) => {
          const isActive = activeBottomTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`floating-nav-tab ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              data-testid={`nav-${item.id}`}
              onClick={() => setActiveBottomTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        className="floating-enquiry-btn"
        aria-label={`Pending enquiries: ${pendingEnquiriesCount}`}
        data-testid="nav-pending-badge"
        onClick={() => setActiveBottomTab('calendar')}
      >
        <span className="floating-enquiry-count" data-testid="pending-count-value">
          {pendingEnquiriesCount}
        </span>
        <span className="floating-enquiry-sub">Pending</span>
      </button>
    </nav>
  );
}
