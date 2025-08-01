// src/components/Pricing.js
import React, { useState, useEffect } from 'react';
import './Pricing.css';

const PricingCard = ({ plan, isPopular }) => {
  return (
    <div className={`pricing-card ${isPopular ? 'popular' : ''}`}>
      {isPopular && <div className="popular-badge">Most Popular</div>}
      <div className="pricing-header">
        <h3 className="plan-name">{plan.name}</h3>
        <div className="price">
          <span className="currency">$</span>
          <span className="amount">{plan.price}</span>
          <span className="period">/{plan.billingCycle}</span>
        </div>
      </div>
      <ul className="features-list">
        {plan.features.map((feature, index) => (
          <li key={index} className="feature-item">
            <span className="check-icon">✓</span>
            {feature}
          </li>
        ))}
      </ul>
      <button className={`pricing-button ${isPopular ? 'popular' : ''}`}>
        Get Started
      </button>
    </div>
  );
};

const Pricing = () => {
  const [pricingData, setPricingData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch pricing data from backend
  useEffect(() => {
    const fetchPricing = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/pricing');
        if (!response.ok) {
          throw new Error('Failed to fetch pricing data');
        }
        const data = await response.json();
        setPricingData(data);
      } catch (err) {
        console.error('Error fetching pricing data:', err);
        setError(err.message);
        // Fallback to static data if API fails
        setPricingData([
          {
            id: 1,
            name: 'Basic',
            price: 29,
            billingCycle: 'monthly',
            features: [
              '10 GB Storage',
              '1 User Account',
              'Basic Analytics',
              'Email Support',
            ],
          },
          {
            id: 2,
            name: 'Pro',
            price: 79,
            billingCycle: 'monthly',
            features: [
              '50 GB Storage',
              '5 User Accounts',
              'Advanced Analytics',
              'Priority Email & Chat Support',
              'API Access',
            ],
          },
          {
            id: 3,
            name: 'Enterprise',
            price: 199,
            billingCycle: 'monthly',
            features: [
              'Unlimited Storage',
              'Unlimited Users',
              'Advanced Analytics',
              '24/7 Dedicated Support',
              'Custom Integrations',
              'Single Sign-On',
            ],
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPricing();
  }, []);

  if (loading) {
    return (
      <section id="pricing" className="section pricing-section">
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <div className="loading">Loading pricing plans...</div>
        </div>
      </section>
    );
  }

  if (error && pricingData.length === 0) {
    return (
      <section id="pricing" className="section pricing-section">
        <div className="container">
          <h2 className="section-title">Simple, Transparent Pricing</h2>
          <div className="error">Error loading pricing plans: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <h2 className="section-title">Simple, Transparent Pricing</h2>
        <p className="section-subtitle">
          Choose the perfect plan for your team. All plans include a 14-day free trial.
        </p>
        <div className="pricing-grid">
          {pricingData.map((plan, index) => (
            <PricingCard 
              key={plan.id || index} 
              plan={plan} 
              isPopular={plan.name === 'Pro'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing; 