import React from 'react';

export default function BookingSuccessModal({ booking, onClose }) {
  if (!booking) return null;

  // Generate random receipt ID once
  const receiptId = React.useMemo(() => {
    return '#LXS-' + Math.floor(10000 + Math.random() * 90000);
  }, [booking]);

  const formatCurrency = (value) => {
    const number = parseFloat(value);
    if (isNaN(number)) return '0.00';
    return number.toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const guestText = () => {
    const adultsNum = parseInt(booking.adults, 10);
    const childrenNum = parseInt(booking.children, 10);

    const aStr = `${adultsNum} Adult${adultsNum > 1 ? 's' : ''}`;
    const cStr = childrenNum > 0 ? `, ${childrenNum} Child${childrenNum > 1 ? 'ren' : ''}` : '';
    return aStr + cStr;
  };

  return (
    <div id="bookingSuccessOverlay" className="modal-overlay success-overlay">
      <div className="success-card">
        <div className="success-icon-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="success-check-icon"
            style={{ color: 'var(--accent-color)' }}
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <path d="m9 11 3 3L22 4" />
          </svg>
        </div>
        <h2>Reservation Confirmed!</h2>
        <p className="booking-id-tag">
          Receipt Booking Reference: <strong>{receiptId}</strong>
        </p>

        <div className="success-receipt-details">
          <p>
            <strong>Property:</strong> <span>{booking.hotelName}</span>
          </p>
          <p>
            <strong>Duration:</strong>{' '}
            <span>
              {booking.checkIn} to {booking.checkOut} ({booking.nights} night
              {booking.nights > 1 ? 's' : ''}), {guestText()}
            </span>
          </p>
          <p>
            <strong>Total Charged:</strong>{' '}
            <span>₹{formatCurrency(booking.totalCost)}</span>
          </p>
        </div>

        <p className="success-notice">
          A confirmation summary has been simulated and saved. Thank you for choosing LuxeStay!
        </p>
        <button id="closeSuccessBtn" className="btn btn-primary" onClick={onClose}>
          Return to Discovery
        </button>
      </div>
    </div>
  );
}
