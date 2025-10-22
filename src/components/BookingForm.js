import React, { useState } from 'react';
import Modal from './Modal';

const BookingForm = ({ bike }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    startDate: '',
    endDate: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [totalCost, setTotalCost] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }

    // Calculate total cost when dates change
    if (name === 'startDate' || name === 'endDate') {
      calculateCost({ ...formData, [name]: value });
    }
  };

  const calculateCost = (data) => {
    if (data.startDate && data.endDate) {
      const start = new Date(data.startDate);
      const end = new Date(data.endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      
      if (days > 0) {
        setTotalCost(days * bike.price);
      } else {
        setTotalCost(0);
      }
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/[-\s]/g, ''))) {
      newErrors.phone = 'Phone number should be 10 digits';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    if (!formData.endDate) {
      newErrors.endDate = 'End date is required';
    }

    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      
      if (end <= start) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setShowModal(true);
    } else {
      setErrors(newErrors);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      startDate: '',
      endDate: '',
      additionalInfo: ''
    });
    setTotalCost(0);
  };

  return (
    <>
      <form className="booking-form" onSubmit={handleSubmit}>
        <h2 className="form-title">Book Your Ride</h2>

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="John Doe"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="john@example.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
            placeholder="1234567890"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startDate">Start Date *</label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className={errors.startDate ? 'error' : ''}
              min={new Date().toISOString().split('T')[0]}
            />
            {errors.startDate && <span className="error-message">{errors.startDate}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="endDate">End Date *</label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className={errors.endDate ? 'error' : ''}
              min={formData.startDate || new Date().toISOString().split('T')[0]}
            />
            {errors.endDate && <span className="error-message">{errors.endDate}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="additionalInfo">Additional Information</label>
          <textarea
            id="additionalInfo"
            name="additionalInfo"
            value={formData.additionalInfo}
            onChange={handleChange}
            rows="4"
            placeholder="Any special requirements or questions?"
          />
        </div>

        {totalCost > 0 && (
          <div className="cost-summary">
            <h3>Total Cost</h3>
            <p className="total-amount">${totalCost}</p>
            <p className="cost-details">
              {Math.ceil((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24))} days × ${bike.price}/day
            </p>
          </div>
        )}

        <button type="submit" className="btn btn-primary btn-large">
          Confirm Booking
        </button>
      </form>

      {showModal && (
        <Modal onClose={closeModal}>
          <div className="modal-success">
            <div className="success-icon">✓</div>
            <h2>Booking Confirmed!</h2>
            <p>Thank you, {formData.name}! Your {bike.name} is reserved.</p>
            <div className="booking-details">
              <p><strong>Dates:</strong> {formData.startDate} to {formData.endDate}</p>
              <p><strong>Total:</strong> ${totalCost}</p>
              <p><strong>Confirmation sent to:</strong> {formData.email}</p>
            </div>
            <button className="btn btn-primary" onClick={closeModal}>
              Done
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};

export default BookingForm;