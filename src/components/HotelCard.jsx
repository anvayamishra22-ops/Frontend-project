import React, { useState } from 'react';

export default function HotelCard({ hotel, onBook }) {
  const photosList = hotel.photos && hotel.photos.length > 0 ? hotel.photos : [hotel.thumbnail];
  const [photoIndex, setPhotoIndex] = useState(0);

  const handlePrevPhoto = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev - 1 + photosList.length) % photosList.length);
  };

  const handleNextPhoto = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setPhotoIndex((prev) => (prev + 1) % photosList.length);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Visual button only: does nothing as per specification
  };

  const formatCurrency = (value) => {
    const number = parseFloat(value);
    if (isNaN(number)) return '0.00';
    return number.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <article className="hotel-card" onClick={() => onBook(hotel.id)}>
      <div className="card-media">
        <img
          src={photosList[photoIndex]}
          className="card-hotel-img"
          alt={hotel.name}
        />
        <span class="badge-overlay-location">{hotel.location}</span>

        {/* Wishlist Button: pure visual, does nothing when clicked */}
        <button
          className="card-wishlist-btn"
          title="Wishlist (Disabled)"
          onClick={handleWishlistClick}
        >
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
            className="lucide lucide-heart"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        {/* Carousel arrows */}
        {photosList.length > 1 && (
          <>
            <button
              className="slider-nav-btn prev card-slider-prev"
              style={{ width: '28px', height: '28px', fontSize: '0.8rem' }}
              onClick={handlePrevPhoto}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              className="slider-nav-btn next card-slider-next"
              style={{ width: '28px', height: '28px', fontSize: '0.8rem' }}
              onClick={handleNextPhoto}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>
      <div className="card-body">
        <div className="card-rating">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="2"
            className="lucide lucide-star"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          <span>{parseFloat(hotel.rating).toFixed(1)}</span>
        </div>
        <h3>{hotel.name}</h3>
        <p className="card-description">{hotel.description}</p>
        <div className="card-footer">
          <div className="card-price">
            <span className="card-price-label">Price per night</span>
            <span className="card-price-amount">₹{formatCurrency(hotel.price)}</span>
          </div>
          <button
            className="btn btn-primary btn-sm view-details-btn"
            onClick={(e) => {
              e.stopPropagation();
              onBook(hotel.id);
            }}
          >
            Book Stay
          </button>
        </div>
      </div>
    </article>
  );
}
