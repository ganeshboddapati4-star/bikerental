import React from 'react';
import { useNavigate } from 'react-router-dom';

const BikeCard = ({ bike }) => {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate(`/booking/${bike.id}`);
  };

  return (
    <div className={`bike-card ${!bike.available ? 'unavailable' : ''}`}>
      <div className="bike-image-wrapper">
        <img src={bike.image} alt={bike.name} className="bike-image" />
        <span className="bike-category">{bike.category}</span>
        {!bike.available && <span className="unavailable-badge">Not Available</span>}
      </div>

      <div className="bike-content">
        <h3 className="bike-name">{bike.name}</h3>
        <p className="bike-description">{bike.description}</p>

        <ul className="bike-features">
          {bike.features.slice(0, 2).map((feature, index) => (
            <li key={index}>✓ {feature}</li>
          ))}
        </ul>

        <div className="bike-footer">
          <div className="bike-price">
            <span className="price-amount">${bike.price}</span>
            <span className="price-period">/day</span>
          </div>
          <button 
            className="btn btn-primary" 
            onClick={handleBookNow}
            disabled={!bike.available}
          >
            {bike.available ? 'Book Now' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BikeCard;