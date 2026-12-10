import React from 'react';
import { SafariDealsProvider, useSafariDeals } from './store/SafariDealsContext.jsx';
import TopBar from './components/TopBar.jsx';
import DealTabs from './components/DealTabs.jsx';
import BookingsCarousel from './components/BookingsCarousel.jsx';
import PlanTripFolder from './components/PlanTripFolder.jsx';
import DealsSection from './components/DealsSection.jsx';
import FloatingBottomNav from './components/FloatingBottomNav.jsx';
import SearchPage from './components/SearchPage.jsx';
import CalendarPage from './components/CalendarPage.jsx';
import AccountSheet from './components/AccountSheet.jsx';

function SafariDealsShell() {
  const { activeBottomTab, toastMessage } = useSafariDeals();

  return (
    <div className="app-shell">
      {toastMessage ? (
        <div className="toast-banner" role="status" data-testid="toast-banner">
          {toastMessage}
        </div>
      ) : null}

      <div className="page-scroll">
        {activeBottomTab === 'home' ? (
          <>
            <TopBar />
            <DealTabs />
            <BookingsCarousel />
            <PlanTripFolder />
            <DealsSection />
          </>
        ) : null}

        {activeBottomTab === 'search' ? <SearchPage /> : null}
        {activeBottomTab === 'calendar' ? <CalendarPage /> : null}
      </div>

      <FloatingBottomNav />
      <AccountSheet />
    </div>
  );
}

export default function App() {
  return (
    <SafariDealsProvider>
      <SafariDealsShell />
    </SafariDealsProvider>
  );
}
