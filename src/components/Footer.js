import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">🚴 BikeRental</h3>
            <p className="footer-text">
              Your trusted partner for bike adventures. Ride your way, explore the city, and enjoy the journey.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/bikes">Our Bikes</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-info">
              <li>📍 123 Bike Street, Cycleville</li>
              <li>📞 +1 (555) 123-4567</li>
              <li>✉️ hello@bikerental.com</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Opening Hours</h4>
            <ul className="footer-info">
              <li>Mon - Fri: 8:00 AM - 8:00 PM</li>
              <li>Sat - Sun: 9:00 AM - 6:00 PM</li>
              <li>🎉 No hidden fees!</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} BikeRental. All rights reserved. Made with ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;