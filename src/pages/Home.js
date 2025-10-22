import React from 'react';
import { Link } from 'react-router-dom';
import { bikesData } from '../data/bikes';
import BikeCard from '../components/BikeCard';

const Home = () => {
  const featuredBikes = bikesData.filter(bike => bike.available).slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Ride Your Way</h1>
            <p className="hero-subtitle">
              Explore the city on two wheels. Book your perfect bike in just 2 minutes.
            </p>
            <div className="hero-buttons">
              <Link to="/bikes" className="btn btn-primary btn-large">
                Browse Bikes
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-large">
                Contact Us
              </Link>
            </div>
            <p className="hero-trust">✓ No hidden fees • ✓ Easy booking • ✓ Ready to ride</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-icon">🔍</div>
              <h3 className="step-title">1. Choose Your Bike</h3>
              <p className="step-description">Browse our collection and find your perfect ride</p>
            </div>
            <div className="step">
              <div className="step-icon">📅</div>
              <h3 className="step-title">2. Book Your Dates</h3>
              <p className="step-description">Select when you want to start your adventure</p>
            </div>
            <div className="step">
              <div className="step-icon">🚴</div>
              <h3 className="step-title">3. Start Riding</h3>
              <p className="step-description">Pick up your bike and enjoy the journey</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Bikes */}
      <section className="featured-bikes">
        <div className="container">
          <h2 className="section-title">Featured Bikes</h2>
          <div className="bikes-grid">
            {featuredBikes.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
          <div className="section-cta">
            <Link to="/bikes" className="btn btn-secondary">
              View All Bikes
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="trust-signals">
        <div className="container">
          <div className="signals-grid">
            <div className="signal">
              <div className="signal-icon">🛡️</div>
              <h3>Fully Insured</h3>
              <p>All bikes covered for your peace of mind</p>
            </div>
            <div className="signal">
              <div className="signal-icon">🔧</div>
              <h3>Well Maintained</h3>
              <p>Regular servicing and safety checks</p>
            </div>
            <div className="signal">
              <div className="signal-icon">💳</div>
              <h3>No Hidden Fees</h3>
              <p>Transparent pricing, pay what you see</p>
            </div>
            <div className="signal">
              <div className="signal-icon">⚡</div>
              <h3>Instant Booking</h3>
              <p>Reserve your bike in under 2 minutes</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;