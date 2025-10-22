import React, { useState } from 'react';
import { bikesData, categories } from '../data/bikes';
import BikeCard from '../components/BikeCard';

const Bikes = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState(50);

  const filteredBikes = bikesData.filter(bike => {
    const categoryMatch = selectedCategory === 'All' || bike.category === selectedCategory;
    const priceMatch = bike.price <= priceRange;
    return categoryMatch && priceMatch;
  });

  return (
    <div className="bikes-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Our Bike Collection</h1>
          <p className="page-subtitle">Find the perfect bike for your adventure</p>
        </div>

        {/* Filters */}
        <div className="filters">
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <div className="category-filters">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">
              Max Price: ${priceRange}/day
            </label>
            <input
              type="range"
              min="10"
              max="50"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="price-slider"
            />
          </div>
        </div>

        {/* Results */}
        <div className="results-info">
          <p>{filteredBikes.length} bikes found</p>
        </div>

        {/* Bikes Grid */}
        {filteredBikes.length > 0 ? (
          <div className="bikes-grid">
            {filteredBikes.map(bike => (
              <BikeCard key={bike.id} bike={bike} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>😔 No bikes found matching your criteria</p>
            <button 
              className="btn btn-secondary"
              onClick={() => {
                setSelectedCategory('All');
                setPriceRange(50);
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Bikes;