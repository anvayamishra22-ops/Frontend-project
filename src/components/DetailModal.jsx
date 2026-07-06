import React, { useState, useEffect } from 'react';

export default function DetailModal({ hotel, onClose, onBookConfirm }) {
  if (!hotel) return null;

  const photosList = hotel.photos && hotel.photos.length > 0 ? hotel.photos : [hotel.thumbnail];
  const [photoIndex, setPhotoIndex] = useState(0);

  // Booking Form State
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [costSummary, setCostSummary] = useState(null);

  // Reset indices and form when hotel changes
  useEffect(() => {
    setPhotoIndex(0);
    setCheckIn('');
    setCheckOut('');
    setAdults('2');
    setChildren('0');
    setCostSummary(null);
  }, [hotel]);

  // Set minimum check-in to today
  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate live costs whenever dates change
  useEffect(() => {
    if (!checkIn || !checkOut) {
      setCostSummary(null);
      return;
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
      setCostSummary(null);
      return;
    }

    const diffTime = checkOutDate.getTime() - checkInDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays <= 0) {
      setCostSummary(null);
      return;
    }

    const price = parseFloat(hotel.price) || 0;
    const roomCost = price * diffDays;
    const tax = roomCost * 0.12; // 12% GST
    const total = roomCost + tax;

    setCostSummary({
      days: diffDays,
      price: price,
      roomCost: roomCost,
      tax: tax,
      total: total
    });
  }, [checkIn, checkOut, hotel.price]);

  const handlePrevPhoto = () => {
    setPhotoIndex((prev) => (prev - 1 + photosList.length) % photosList.length);
  };

  const handleNextPhoto = () => {
    setPhotoIndex((prev) => (prev + 1) % photosList.length);
  };

  const formatCurrency = (value) => {
    const number = parseFloat(value);
    if (isNaN(number)) return '0.00';
    return number.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!costSummary) return;

    onBookConfirm({
      hotelName: hotel.name,
      checkIn: checkIn,
      checkOut: checkOut,
      nights: costSummary.days,
      adults: adults,
      children: children,
      totalCost: costSummary.total
    });
  };

  return (
    <div id="detailModal" className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          &times;
        </button>

        <div className="modal-content-grid">
          {/* Left Side: Photo Slider & Gallery */}
          <div className="modal-gallery-pane">
            <div className="modal-main-image-container">
              <img id="modalMainImg" src={photosList[photoIndex]} alt={hotel.name} />
              {photosList.length > 1 && (
                <>
                  <button className="slider-nav-btn prev" onClick={handlePrevPhoto}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="lucide"
                    >
                      <path d="m15 18-6-6 6-6" />
                    </svg>
                  </button>
                  <button className="slider-nav-btn next" onClick={handleNextPhoto}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="lucide"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails grid */}
            {photosList.length > 1 && (
              <div className="modal-thumbnails">
                {photosList.map((photo, idx) => (
                  <img
                    key={photo + idx}
                    src={photo}
                    alt={`Thumbnail ${idx}`}
                    className={`modal-thumbnail-item ${idx === photoIndex ? 'active' : ''}`}
                    onClick={() => setPhotoIndex(idx)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Right Side: Info & Form */}
          <div className="modal-info-pane">
            <div className="modal-hotel-header">
              <span className="badge badge-rating">{parseFloat(hotel.rating).toFixed(1)} ⭐</span>
              <h2>{hotel.name}</h2>
              <p className="modal-location">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="lucide"
                  style={{ marginRight: '4px', verticalAlign: 'middle' }}
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{hotel.location}, India</span>
              </p>
            </div>

            <div className="modal-description">
              <h3>About the Hotel</h3>
              <p>{hotel.description}</p>
            </div>

            {/* Property Amenities */}
            <div className="modal-amenities">
              <h3>Property Amenities</h3>
              <div className="amenities-grid">
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>{' '}
                  Free High-speed WiFi
                </span>
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
                    <path d="M2 12c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
                    <path d="M2 18c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.5 0 2.5 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
                  </svg>{' '}
                  Infinity Pool
                </span>
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>{' '}
                  Gourmet Dining
                </span>
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m6.5 6.5 11 11M21 21l-3.5-3.5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z" />
                  </svg>{' '}
                  Fitness Center
                </span>
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="1" y="3" width="22" height="18" rx="2" ry="2" />
                    <path d="M7 21V3M17 21V3" />
                  </svg>{' '}
                  Valet Parking
                </span>
                <span className="amenity-item">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>{' '}
                  Wellness Spa
                </span>
              </div>
            </div>

            {/* Booking Form */}
            <div className="booking-section">
              <div className="booking-header">
                <div>
                  <span className="booking-price-label">Price per night:</span>
                  <span className="booking-price-val">₹{formatCurrency(hotel.price)}</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="checkInDate">Check-In</label>
                    <input
                      type="date"
                      id="checkInDate"
                      min={todayStr}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="checkOutDate">Check-Out</label>
                    <input
                      type="date"
                      id="checkOutDate"
                      min={checkIn || todayStr}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-row" style={{ marginTop: '12px' }}>
                  {/* Adults Selector */}
                  <div className="form-group">
                    <label htmlFor="adultsCount">Adults</label>
                    <select
                      id="adultsCount"
                      className="custom-select"
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                    >
                      <option value="1">1 Adult</option>
                      <option value="2">2 Adults</option>
                      <option value="3">3 Adults</option>
                      <option value="4">4 Adults</option>
                    </select>
                  </div>

                  {/* Children Selector */}
                  <div className="form-group">
                    <label htmlFor="childrenCount">Children</label>
                    <select
                      id="childrenCount"
                      className="custom-select"
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                    >
                      <option value="0">0 Children</option>
                      <option value="1">1 Child</option>
                      <option value="2">2 Children</option>
                      <option value="3">3 Children</option>
                    </select>
                  </div>
                </div>

                {/* Cost Summary Panel */}
                {costSummary && (
                  <div className="booking-summary-panel">
                    <div className="summary-row">
                      <span>
                        ₹{formatCurrency(costSummary.price)} x {costSummary.days} night
                        {costSummary.days > 1 ? 's' : ''}
                      </span>
                      <span>₹{formatCurrency(costSummary.roomCost)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Tax & Fees (12% GST)</span>
                      <span>₹{formatCurrency(costSummary.tax)}</span>
                    </div>
                    <hr />
                    <div className="summary-row total">
                      <span>Estimated Total</span>
                      <span>₹{formatCurrency(costSummary.total)}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  id="bookNowBtn"
                  className="btn btn-primary btn-block"
                  disabled={!costSummary}
                  style={{ marginTop: '15px' }}
                >
                  Confirm Reservation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
