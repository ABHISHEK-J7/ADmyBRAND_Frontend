// src/components/FAQ.js
import React, { useState, useEffect } from 'react';
import './FAQ.css';

const FAQItem = ({ question, answer, index, activeIndex, setActiveIndex }) => {
  const isActive = index === activeIndex;
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, index * 100);
    return () => clearTimeout(timer);
  }, [index]);

  const toggleFAQ = () => {
    setActiveIndex(isActive ? null : index);
  };

  return (
    <div 
      className={`faq-item glass-card animate-on-scroll ${isVisible ? 'is-visible' : ''} ${isActive ? 'active' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <button 
        className="faq-question" 
        onClick={toggleFAQ}
        aria-expanded={isActive}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="question-text">{question}</span>
        <div className="faq-icon-container">
          <svg 
            className={`faq-icon ${isActive ? 'active' : ''}`} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </button>
      
      <div 
        className={`faq-answer ${isActive ? 'active' : ''}`}
        id={`faq-answer-${index}`}
        aria-hidden={!isActive}
      >
        <div className="answer-content">
          <p>{answer}</p>
        </div>
      </div>
      
      <div className="faq-glow"></div>
    </div>
  );
};

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [faqData, setFaqData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Fetch FAQ data from backend
  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/faq');
        if (!response.ok) {
          throw new Error('Failed to fetch FAQs');
        }
        const data = await response.json();
        setFaqData(data);
      } catch (err) {
        console.error('Error fetching FAQs:', err);
        setError(err.message);
        // Fallback to static data if API fails
        setFaqData([
          {
            question: "How do I get started with the platform?",
            answer: "Getting started is easy! Simply click the 'Get Started For Free' button, create your account, and follow the on-screen tutorial. You'll be up and running in less than five minutes with full access to all features."
          },
          {
            question: "Can I integrate my existing tools?",
            answer: "Absolutely! We offer a wide range of integrations with popular tools like Slack, Jira, Trello, GitHub, and more. You can manage your integrations from your account settings and set up automated workflows."
          },
          {
            question: "What is your data privacy policy?",
            answer: "Data security is our top priority. We use industry-standard encryption for data in transit and at rest. Our systems are regularly audited for security vulnerabilities and we are fully GDPR and CCPA compliant."
          },
          {
            question: "Is there a free trial available?",
            answer: "Yes, we offer a 14-day free trial on all our plans with no credit card required. This gives you full access to all features so you can see which plan is right for your team's needs."
          },
          {
            question: "Do you offer customer support?",
            answer: "We provide comprehensive customer support including 24/7 live chat for Pro and Enterprise plans, email support for all users, and an extensive knowledge base with tutorials and guides."
          },
          {
            question: "Can I upgrade or downgrade my plan?",
            answer: "Yes, you can upgrade or downgrade your plan at any time from your account dashboard. Changes are prorated and take effect immediately. You can also cancel your subscription at any time."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  if (loading) {
    return (
      <section id="faq" className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="loading">Loading FAQs...</div>
        </div>
      </section>
    );
  }

  if (error && faqData.length === 0) {
    return (
      <section id="faq" className="section faq-section">
        <div className="container">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="error">Error loading FAQs: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="faq" className="section faq-section">
      <div className="faq-background">
        <div className="bg-pattern bg-pattern-1"></div>
        <div className="bg-pattern bg-pattern-2"></div>
      </div>
      
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Everything you need to know about our platform. Can't find the answer you're looking for? 
            <a href="#contact" className="contact-link"> Get in touch</a> with our support team.
          </p>
        </div>
        
        <div className="faq-container">
          {faqData.map((faq, index) => (
            <FAQItem 
              key={faq.id || index} 
              index={index}
              {...faq} 
              activeIndex={activeIndex}
              setActiveIndex={setActiveIndex}
            />
          ))}
        </div>
        
        <div className="faq-cta">
          <div className="cta-content">
            <h3>Still have questions?</h3>
            <p>Our support team is here to help you get the most out of our platform</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">
                <span>Contact Support</span>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </button>
              <button className="btn btn-secondary">
                <span>View Documentation</span>
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;