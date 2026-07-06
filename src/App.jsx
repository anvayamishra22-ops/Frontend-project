import React, { useState, useEffect, useMemo } from 'react';
import FilterSidebar from './components/FilterSidebar';
import HotelCard from './components/HotelCard';
import Pagination from './components/Pagination';
import DetailModal from './components/DetailModal';
import BookingSuccessModal from './components/BookingSuccessModal';

const API_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';
const ITEMS_PER_PAGE = 6;

export default function App() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Filter States
  const [activeCity, setActiveCity] = useState('All');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [minRating, setMinRating] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  // Modal States
  const [selectedHotelId, setSelectedHotelId] = useState(null);
  const [successBooking, setSuccessBooking] = useState(null);

  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('luxestay_theme') || 'light';
  });

  // Fetch hotels on mount
  const fetchHotels = async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const json = await response.json();
      setHotels(json.data || []);
    } catch (err) {
      console.error('Error fetching hotels:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  // Sync theme with body class and local storage
  useEffect(() => {
    if (theme === 'dark') {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('luxestay_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Filter and Sort hotels
  const filteredAndSortedHotels = useMemo(() => {
    // 1. Filter
    let result = hotels.filter((hotel) => {
      const matchesCity =
        activeCity === 'All' ||
        hotel.location.toLowerCase() === activeCity.toLowerCase();

      const price = parseFloat(hotel.price) || 0;
      const matchesPrice = price >= minPrice && price <= maxPrice;

      const matchesRating = hotel.rating >= minRating;

      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        hotel.name.toLowerCase().includes(query) ||
        hotel.location.toLowerCase().includes(query);

      return matchesCity && matchesPrice && matchesRating && matchesSearch;
    });

    // 2. Sort
    if (sortBy === 'price-asc') {
      result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    } else if (sortBy === 'rating-desc') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [hotels, activeCity, minPrice, maxPrice, minRating, searchQuery, sortBy]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCity, minPrice, maxPrice, minRating, searchQuery, sortBy]);

  // Paginated hotels
  const paginatedHotels = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredAndSortedHotels.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredAndSortedHotels, currentPage]);

  const resetFilters = () => {
    setActiveCity('All');
    setMinPrice(0);
    setMaxPrice(15000);
    setMinRating(0);
    setSearchQuery('');
    setSortBy('default');
  };

  const selectedHotel = useMemo(() => {
    if (!selectedHotelId) return null;
    return hotels.find((h) => h.id === selectedHotelId) || null;
  }, [hotels, selectedHotelId]);

  const handleBookConfirm = (bookingDetails) => {
    setSelectedHotelId(null);
    setSuccessBooking(bookingDetails);
  };

  return (
    <div className="app-root">
      {/* Header / Navbar */}
      <header className="navbar">
        <div className="navbar-container">
          <a href="#" className="logo">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-hotel"
              style={{ marginRight: '6px' }}
            >
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>LuxeStay</span>
          </a>

          <div className="nav-search-box">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="search-icon"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="text"
              placeholder="Search by name or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="nav-actions">
            {/* Visual Wishlist Button only */}
            <button className="wishlist-btn" title="Wishlist (Disabled)">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lucide lucide-heart"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              <span className="badge">0</span>
            </button>

            {/* Dark Mode Toggle */}
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title="Toggle Dark/Light Mode"
            >
              {theme === 'light' ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-moon"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-sun"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-bg-container">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
            alt="Hero Stay"
            className="hero-bg-img active"
          />
        </div>
        <div className="hero-content">
          <h1>Find Your Next Dream Stay</h1>
          <p>Discover handpicked luxury hotels across premium locations with direct API booking simulation.</p>

          <div className="search-bar-container">
            <div className="search-field">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="lucide lucide-search"
                style={{ color: '#aaa', marginRight: '8px' }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                placeholder="Where do you want to stay? (e.g. Goa, Noida)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              className="btn btn-primary"
              onClick={() => {
                document.getElementById('resultsHeading')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="main-container">
        <FilterSidebar
          activeCity={activeCity}
          setActiveCity={setActiveCity}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          minRating={minRating}
          setMinRating={setMinRating}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onReset={resetFilters}
        />

        <section className="hotels-section">
          <div className="section-header">
            <h2 id="resultsHeading">
              {activeCity === 'All' ? 'All Available Hotels' : `Luxury Stays in ${activeCity}`}
            </h2>
            <span id="resultsCount" className="results-count">
              {loading
                ? 'Loading hotels...'
                : `${filteredAndSortedHotels.length} propert${
                    filteredAndSortedHotels.length === 1 ? 'y' : 'ies'
                  } found`}
            </span>
          </div>

          {/* Loading State */}
          {loading && (
            <div id="loadingState" className="loading-state">
              <div className="spinner"></div>
              <p>Fetching handpicked luxury escapes...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div id="errorState" className="error-state">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="error-icon"
                style={{ color: 'var(--danger-color)', marginBottom: '15px' }}
              >
                <line x1="1" y1="1" x2="23" y2="23" />
                <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.5a10.93 10.93 0 0 1-5 8.5M5 12.5a10.94 10.94 0 0 1 5.83-2.84" />
                <path d="M12 2A10 10 0 0 1 22 12c0 2.22-.72 4.26-1.92 5.92" />
                <path d="M8.47 2.8A10 10 0 0 0 2 12c0 3.32 1.62 6.27 4.12 8.12" />
              </svg>
              <h3>Connection Issue</h3>
              <p>Could not load hotel inventory from API. Please verify internet connectivity.</p>
              <button className="btn btn-primary" onClick={fetchHotels}>
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredAndSortedHotels.length === 0 && (
            <div id="emptyState" className="empty-state">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="empty-icon"
                style={{ color: 'var(--text-muted)', marginBottom: '15px' }}
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
                <path d="M8 11h6" />
              </svg>
              <h3>No Properties Found</h3>
              <p>No luxury hotels match your current search queries or filter boundaries.</p>
              <button className="btn btn-secondary" onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          )}

          {/* Hotel Grid */}
          {!loading && !error && filteredAndSortedHotels.length > 0 && (
            <>
              <div className="hotels-grid" id="hotelsGrid">
                {paginatedHotels.map((hotel) => (
                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                    onBook={setSelectedHotelId}
                  />
                ))}
              </div>

              {/* Pagination */}
              <Pagination
                totalItems={filteredAndSortedHotels.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={currentPage}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="logo" style={{ justifyContent: 'center' }}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="lucide"
                style={{ marginRight: '6px' }}
              >
                <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
              <span>LuxeStay</span>
            </div>
            <p>Premium hotel search platform. Built for university assignment using React and responsive design styles.</p>
          </div>
          <div className="footer-copyright">
            <p>&copy; 2026 LuxeStay Platform. Created for Academic Project Submission.</p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {selectedHotel && (
        <DetailModal
          hotel={selectedHotel}
          onClose={() => setSelectedHotelId(null)}
          onBookConfirm={handleBookConfirm}
        />
      )}

      {successBooking && (
        <BookingSuccessModal
          booking={successBooking}
          onClose={() => setSuccessBooking(null)}
        />
      )}
    </div>
  );
}
