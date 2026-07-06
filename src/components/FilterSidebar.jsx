import React from 'react';

const CITIES = [
  'All', 'Goa', 'Noida', 'Bengaluru', 'Mumbai',
  'Delhi', 'Pune', 'Jaipur', 'Hyderabad',
  'Kolkata', 'Chennai', 'Ahmedabad', 'Gurgaon'
];

export default function FilterSidebar({
  activeCity,
  setActiveCity,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  onReset
}) {
  const handleSliderChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setMaxPrice(value);
  };

  return (
    <aside className="filters-sidebar">
      <div className="sidebar-header">
        <h3>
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
            className="lucide lucide-filter"
          >
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>{' '}
          Filters
        </h3>
        <button id="resetFiltersBtn" className="btn-text" onClick={onReset}>
          Reset All
        </button>
      </div>

      {/* Popular Destinations */}
      <div className="filter-group">
        <label>Popular Destinations</label>
        <div className="city-badges" id="cityBadgesContainer">
          {CITIES.map((city) => (
            <span
              key={city}
              className={`city-badge ${activeCity === city ? 'active' : ''}`}
              onClick={() => setActiveCity(city)}
            >
              {city === 'All' ? 'All Cities' : city}
            </span>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="filter-group">
        <label>Price Range (per night)</label>
        <div className="price-slider-group">
          <div className="price-inputs">
            <div>
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                id="minPriceInput"
                placeholder="Min"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(Math.max(0, parseInt(e.target.value, 10) || 0))}
              />
            </div>
            <div>
              <span className="currency-symbol">₹</span>
              <input
                type="number"
                id="maxPriceInput"
                placeholder="Max"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Math.max(0, parseInt(e.target.value, 10) || 0))}
              />
            </div>
          </div>
          <input
            type="range"
            id="priceRangeSlider"
            min="0"
            max="15000"
            step="500"
            value={maxPrice > 15000 ? 15000 : maxPrice}
            onChange={handleSliderChange}
            className="custom-range"
          />
          <div className="slider-labels">
            <span>₹0</span>
            <span id="sliderValueText">Up to ₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="filter-group">
        <label>Minimum Rating</label>
        <div className="rating-filter-container">
          <select
            id="ratingSelect"
            className="custom-select"
            value={minRating}
            onChange={(e) => setMinRating(parseFloat(e.target.value))}
          >
            <option value="0">All Ratings</option>
            <option value="4.5">Excellent (4.5+ ⭐)</option>
            <option value="4.0">Very Good (4.0+ ⭐)</option>
            <option value="3.5">Good (3.5+ ⭐)</option>
            <option value="3.0">Average (3.0+ ⭐)</option>
          </select>
        </div>
      </div>

      {/* Sorting Option */}
      <div className="filter-group">
        <label>Sort By</label>
        <select
          id="sortSelect"
          className="custom-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default (Featured)</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
        </select>
      </div>
    </aside>
  );
}
