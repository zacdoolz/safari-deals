import React from 'react';
import {
  BUDGET_OPTIONS,
  REGIONS,
  useSafariDeals
} from '../store/SafariDealsContext.jsx';

export default function PlanTripFolder() {
  const {
    tripExpanded,
    setTripExpanded,
    residency,
    setResidency,
    selectedRegion,
    setSelectedRegion,
    guests,
    setGuests,
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    budget,
    setBudget,
    runTripSearch
  } = useSafariDeals();

  const summary = `${residency} · ${selectedRegion} · ${guests} ${guests === 1 ? 'guest' : 'guests'}`;

  return (
    <section className="trip-folder-wrap" aria-label="Plan your trip">
      <div className="trip-folder-card">
        <button
          type="button"
          className="trip-folder-trigger"
          aria-expanded={tripExpanded}
          data-testid="plan-trip-toggle"
          onClick={() => setTripExpanded((prev) => !prev)}
        >
          <div className="trip-folder-left">
            <div className="trip-folder-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 7a2 2 0 0 1 2-2h4.6l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div style={{ minWidth: 0 }}>
              <div className="trip-folder-title">Plan your trip</div>
              <div className="trip-folder-summary" data-testid="plan-trip-summary">
                {summary}
              </div>
            </div>
          </div>

          <span className={`trip-folder-chevron ${tripExpanded ? 'open' : ''}`} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M6 9l6 6 6-6" stroke="#111111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>

        {tripExpanded ? (
          <div className="trip-folder-body" data-testid="plan-trip-expanded">
            <div>
              <span className="trip-field-label">Residency</span>
              <div className="segmented-control" role="group" aria-label="Residency toggle">
                {['SA resident', 'International'].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={residency === opt ? 'active' : ''}
                    data-testid={`residency-${opt === 'SA resident' ? 'sa' : 'intl'}`}
                    onClick={() => setResidency(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <p className="residency-note" data-testid="residency-note">
                {residency === 'SA resident'
                  ? 'Showing South African rates. You may need to show an SA ID at check-in.'
                  : 'Showing international visitor rates.'}
              </p>
            </div>

            <div>
              <span className="trip-field-label">Region or park</span>
              <div className="region-chips">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    className={`chip-btn ${selectedRegion === region ? 'active' : ''}`}
                    data-testid={`region-chip-${region}`}
                    onClick={() => setSelectedRegion(region)}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="trip-field-label">Guests</span>
              <div className="guests-row">
                <span style={{ fontSize: '14px', fontWeight: 550 }}>Adults &amp; children</span>
                <div className="guests-stepper">
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Decrease guests"
                    data-testid="guests-minus"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  >
                    −
                  </button>
                  <span className="stepper-value" data-testid="guests-count">
                    {guests}
                  </span>
                  <button
                    type="button"
                    className="stepper-btn"
                    aria-label="Increase guests"
                    data-testid="guests-plus"
                    onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div>
              <span className="trip-field-label">Check-in &amp; Check-out</span>
              <div className="dates-grid">
                <input
                  type="date"
                  className="date-input"
                  aria-label="Check-in date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                />
                <input
                  type="date"
                  className="date-input"
                  aria-label="Check-out date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                />
              </div>
            </div>

            <div>
              <span className="trip-field-label">Budget per person per night</span>
              <div className="region-chips">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`chip-btn ${budget === opt ? 'active' : ''}`}
                    onClick={() => setBudget(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="trip-search-btn"
              data-testid="trip-search-btn"
              onClick={runTripSearch}
            >
              Search
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
