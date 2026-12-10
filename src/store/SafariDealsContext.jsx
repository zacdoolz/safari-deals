import React, { createContext, useContext, useMemo, useState } from 'react';
import mockData from '../../data/lodges.json';

const SafariDealsContext = createContext(null);

export const DEAL_TABS = [
  "This month's deals",
  'Ending soon',
  'Following',
  'Saved'
];

export const REGIONS = [
  'All regions',
  'Greater Kruger',
  'Madikwe',
  'Pilanesberg',
  'Cape Town'
];

export const BUDGET_OPTIONS = [
  'Any budget',
  'Under R2 500',
  'Under R3 500',
  'Under R5 000',
  'R5 000+'
];

export const CATEGORIES = [
  'Big Five',
  'Family friendly',
  'Romantic',
  'Last minute',
  'Budget',
  'Luxury'
];

export function formatRand(amount) {
  return 'R' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
}

export function formatDateRange(checkIn, checkOut) {
  const fmt = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${d} ${months[m - 1]} ${y}`;
  };
  return `${fmt(checkIn)} – ${fmt(checkOut)}`;
}

export function SafariDealsProvider({ children }) {
  const [activeBottomTab, setActiveBottomTab] = useState('home');
  const [accountSheetOpen, setAccountSheetOpen] = useState(false);

  // S1 + S2
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDealTab, setActiveDealTab] = useState("This month's deals");

  // S4 Trip Folder
  const [tripExpanded, setTripExpanded] = useState(false);
  const [residency, setResidency] = useState('SA resident');
  const [selectedRegion, setSelectedRegion] = useState('All regions');
  const [guests, setGuests] = useState(2);
  const [checkIn, setCheckIn] = useState('2027-01-15');
  const [checkOut, setCheckOut] = useState('2027-01-18');
  const [budget, setBudget] = useState('Any budget');

  // S5 Results state
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [dealsViewMode, setDealsViewMode] = useState('list');

  // S6 + S9 + S10 shared mutable state
  const [enquiries, setEnquiries] = useState(mockData.initialEnquiries);
  const [savedIds, setSavedIds] = useState(() =>
    mockData.lodges.filter((l) => l.isSaved).map((l) => l.id)
  );
  const [followingIds, setFollowingIds] = useState(() =>
    mockData.lodges.filter((l) => l.isFollowing).map((l) => l.id)
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState([
    'marula-ridge',
    'kalahari-drift'
  ]);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => setToastMessage(null), 2600);
  };

  const getRate = (lodge) => {
    if (residency === 'International') {
      return {
        price: lodge.intlPrice,
        original: lodge.intlOriginalPrice,
        saIdRequired: false
      };
    }
    return {
      price: lodge.saPrice,
      original: lodge.saOriginalPrice,
      saIdRequired: lodge.saIdRequired
    };
  };

  const filteredLodges = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return mockData.lodges.filter((lodge) => {
      // S2 Pill Tab filter
      if (activeDealTab === 'Ending soon' && !lodge.isEndingSoon) return false;
      if (activeDealTab === 'Following' && !followingIds.includes(lodge.id)) return false;
      if (activeDealTab === 'Saved' && !savedIds.includes(lodge.id)) return false;

      // S1 live search filter by lodge or region
      if (q) {
        const hay = `${lodge.name} ${lodge.region}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      // S4 active search filters (applied after Search button tapped)
      if (hasSearched) {
        if (selectedRegion !== 'All regions' && lodge.region !== selectedRegion) {
          return false;
        }
        const activePrice = residency === 'International' ? lodge.intlPrice : lodge.saPrice;
        if (budget === 'Under R2 500' && activePrice >= 2500) return false;
        if (budget === 'Under R3 500' && activePrice >= 3500) return false;
        if (budget === 'Under R5 000' && activePrice >= 5000) return false;
        if (budget === 'R5 000+' && activePrice < 5000) return false;
      }

      // S8 Category tile filter
      if (selectedCategory && !lodge.categories.includes(selectedCategory)) {
        return false;
      }

      return true;
    });
  }, [
    activeDealTab,
    followingIds,
    savedIds,
    searchQuery,
    hasSearched,
    selectedRegion,
    budget,
    residency,
    selectedCategory
  ]);

  const pendingEnquiriesCount = useMemo(
    () => enquiries.filter((e) => e.status === 'Pending').length,
    [enquiries]
  );

  // Set of ISO dates YYYY-MM-DD covered by Confirmed enquiries
  const confirmedDatesMap = useMemo(() => {
    const map = {};
    enquiries
      .filter((e) => e.status === 'Confirmed')
      .forEach((enq) => {
        const start = new Date(`${enq.checkIn}T00:00:00`);
        const end = new Date(`${enq.checkOut}T00:00:00`);
        for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
          const iso = d.toISOString().slice(0, 10);
          map[iso] = enq.lodgeName;
        }
      });
    return map;
  }, [enquiries]);

  const runTripSearch = () => {
    setHasSearched(true);
    setSelectedCategory(null);
    setTripExpanded(false);
  };

  const selectCategoryFromSearch = (category) => {
    setSelectedCategory(category);
    setHasSearched(true);
    setActiveDealTab("This month's deals");
    setActiveBottomTab('home');
    setDealsViewMode('list');
  };

  const resetSearchFilters = () => {
    setHasSearched(false);
    setSelectedCategory(null);
    setSelectedRegion('All regions');
    setBudget('Any budget');
    setSearchQuery('');
    setActiveDealTab("This month's deals");
  };

  const createEnquiry = (lodge) => {
    const activeRate = residency === 'International' ? lodge.intlPrice : lodge.saPrice;
    const newEnq = {
      id: `enq-${Date.now()}`,
      lodgeId: lodge.id,
      lodgeName: lodge.name,
      region: lodge.region,
      checkIn,
      checkOut,
      guests,
      status: 'Pending',
      thumbnail: lodge.thumbnail,
      subtotalSa: activeRate
    };
    setEnquiries((prev) => [newEnq, ...prev]);
    setRecentlyViewedIds((prev) => [lodge.id, ...prev.filter((id) => id !== lodge.id)]);
    showToast(`Pending enquiry added for ${lodge.name}`);
  };

  const confirmEnquiry = (enquiryId) => {
    setEnquiries((prev) =>
      prev.map((enq) =>
        enq.id === enquiryId ? { ...enq, status: 'Confirmed' } : enq
      )
    );
    const target = enquiries.find((e) => e.id === enquiryId);
    if (target) {
      showToast(`${target.lodgeName} confirmed on calendar`);
    }
  };

  const toggleSaved = (lodgeId) => {
    setSavedIds((prev) =>
      prev.includes(lodgeId) ? prev.filter((id) => id !== lodgeId) : [...prev, lodgeId]
    );
    setRecentlyViewedIds((prev) => [lodgeId, ...prev.filter((id) => id !== lodgeId)]);
  };

  const toggleFollowing = (lodgeId) => {
    setFollowingIds((prev) =>
      prev.includes(lodgeId) ? prev.filter((id) => id !== lodgeId) : [...prev, lodgeId]
    );
  };

  const recordRecentlyViewed = (lodgeId) => {
    setRecentlyViewedIds((prev) => [lodgeId, ...prev.filter((id) => id !== lodgeId)]);
  };

  const value = {
    allLodges: mockData.lodges,
    stories: mockData.stories,
    accountData: mockData.account,
    activeBottomTab,
    setActiveBottomTab,
    accountSheetOpen,
    setAccountSheetOpen,
    searchQuery,
    setSearchQuery,
    activeDealTab,
    setActiveDealTab,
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
    hasSearched,
    selectedCategory,
    dealsViewMode,
    setDealsViewMode,
    filteredLodges,
    enquiries,
    pendingEnquiriesCount,
    confirmedDatesMap,
    savedIds,
    followingIds,
    recentlyViewedIds,
    toastMessage,
    getRate,
    runTripSearch,
    selectCategoryFromSearch,
    resetSearchFilters,
    createEnquiry,
    confirmEnquiry,
    toggleSaved,
    toggleFollowing,
    recordRecentlyViewed
  };

  return (
    <SafariDealsContext.Provider value={value}>
      {children}
    </SafariDealsContext.Provider>
  );
}

export function useSafariDeals() {
  const ctx = useContext(SafariDealsContext);
  if (!ctx) throw new Error('useSafariDeals must be used inside SafariDealsProvider');
  return ctx;
}
