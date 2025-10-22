import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { bikesData } from '../data/bikes';
import BookingForm from '../components/BookingForm';

const Booking = () => {
  const { bikeId } = useParams();
  const navigate = useNavigate();
  const bike = bikesData.find(b => b.id === parseInt(bikeId));

  if (!bike) {
    return (
      <div className="container">
        <div className="not-found">
          <h2>Bike not found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/bikes')}>
            Back to Bikes
          </button>
        </div>
      </div>
    );
  }

  if (!bike.available) {
    return (
      <div className="container">
        <div className="not-found">
          <h2>This bike is currently unavailable</h2>
          <button className="btn btn-primary" onClick={() => navigate('/bikes')}>
            Browse Other Bikes
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <div className="container">
        <div className="booking-content">
          <div className="bike-details">
            <img src={bike.image} alt={bike.name} className="bike-detail-image" />
            <div className="bike-info">
              <span className="bike-category-badge">{bike.category}</span>
              <h1 className="bike-detail-name">{bike.name}</h1>
              <p className="bike-detail-description">{bike.description}</p>
              
              <div className="bike-features-list">
                <h3>Features:</h3>
                <ul>
                  {bike.features.map((feature, index) => (
                    <li key={index}>✓ {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="bike-pricing">
                <div className="price-badge">
                  <span className="price-amount">${bike.price}</span>
                  <span className="price-period">/day</span>
                </div>
              </div>
            </div>
          </div>

          <div className="booking-form-wrapper">
            <BookingForm bike={bike} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;