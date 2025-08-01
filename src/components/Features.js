// src/components/Features.js
import React from 'react';
import useIntersectionObserver from '../hooks/useIntersectionObserver';
import './Features.css';

// Modern SVG Icons with futuristic design
const FeatureIcon = ({ iconType, index }) => {
  const icons = {
    architecture: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    sync: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
    ),
    security: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    analytics: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 3v18h18"/>
        <path d="M18 17V9M12 17V5M6 17v-3"/>
      </svg>
    ),
    automation: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
    ),
    integrations: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    )
  };

  return (
    <div className="feature-icon-wrapper" style={{ animationDelay: `${index * 0.1}s` }}>
      {icons[iconType]}
    </div>
  );
};

const FeatureCard = ({ iconType, title, description, index }) => {
  const [setRef, isVisible] = useIntersectionObserver({ threshold: 0.1 });
  
  return (
    <div 
      ref={setRef} 
      className={`feature-card glass-card animate-on-scroll ${isVisible ? 'is-visible' : ''}`}
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className="feature-icon-container">
        <FeatureIcon iconType={iconType} index={index} />
        <div className="icon-glow"></div>
      </div>
      
      <div className="feature-content">
        <h3 className="feature-title">{title}</h3>
        <p className="feature-description">{description}</p>
      </div>
      
      <div className="feature-hover-effect">
        <div className="hover-glow"></div>
      </div>
    </div>
  );
};

const Features = () => {
  const featureData = [
    {
      iconType: 'architecture',
      title: "Modular Architecture",
      description: "Build scalable and maintainable applications with our flexible component-based system designed for the future."
    },
    {
      iconType: 'sync',
      title: "Real-time Sync",
      description: "Collaborate seamlessly with instant data synchronization across all your devices and team members."
    },
    {
      iconType: 'security',
      title: "Advanced Security",
      description: "Your data is protected with end-to-end encryption and enterprise-grade security protocols."
    },
    {
      iconType: 'analytics',
      title: "Powerful Analytics",
      description: "Gain deep insights into your performance with our intuitive and powerful analytics dashboard."
    },
    {
      iconType: 'automation',
      title: "Smart Automation",
      description: "Automate repetitive tasks and workflows to save time and boost your team's efficiency."
    },
    {
      iconType: 'integrations',
      title: "Custom Integrations",
      description: "Connect with your favorite tools and services with our extensive library of integrations."
    }
  ];

  return (
    <section id="features" className="section features-section">
      <div className="features-background">
        <div className="bg-orb bg-orb-1"></div>
        <div className="bg-orb bg-orb-2"></div>
        <div className="bg-orb bg-orb-3"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Choose Us?</h2>
          <p className="section-subtitle">
            We provide a robust suite of features designed to enhance productivity, 
            foster collaboration, and drive success in the digital age.
          </p>
        </div>
        
        <div className="features-grid">
          {featureData.map((feature, index) => (
            <FeatureCard 
              key={index} 
              {...feature} 
              index={index}
            />
          ))}
        </div>
        
        <div className="features-cta">
          <div className="cta-content">
            <h3>Ready to Transform Your Workflow?</h3>
            <p>Join thousands of teams already using our platform</p>
            <button className="btn btn-primary">
              <span>Start Free Trial</span>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;