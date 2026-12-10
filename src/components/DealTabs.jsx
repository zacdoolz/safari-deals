import React from 'react';
import { DEAL_TABS, useSafariDeals } from '../store/SafariDealsContext.jsx';

export default function DealTabs() {
  const { activeDealTab, setActiveDealTab } = useSafariDeals();

  return (
    <nav className="tabs-row" aria-label="Deal filters">
      {DEAL_TABS.map((tab) => {
        const isActive = activeDealTab === tab;
        return (
          <button
            key={tab}
            type="button"
            className={`tab-pill ${isActive ? 'active' : ''}`}
            aria-pressed={isActive}
            data-testid={`deal-tab-${tab}`}
            onClick={() => setActiveDealTab(tab)}
          >
            {tab}
          </button>
        );
      })}
    </nav>
  );
}
