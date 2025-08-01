// src/components/Testimonials.js
import React, { useState, useEffect, useCallback } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch testimonials from backend
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://localhost:3001/api/testimonials');
        if (!response.ok) {
          throw new Error('Failed to fetch testimonials');
        }
        const data = await response.json();
        setTestimonials(data);
      } catch (err) {
        console.error('Error fetching testimonials:', err);
        setError(err.message);
        // Fallback to static data if API fails
        setTestimonials([
          {
            quote: "This platform has completely transformed our project management. The real-time collaboration is a game-changer for our remote team.",
            name: "Maria Garcia",
            title: "Project Manager, Creative Solutions",
            image: "https://i.pravatar.cc/150?img=1"
          },
          {
            quote: "The analytics dashboard is incredibly powerful yet easy to use. We've uncovered insights that have directly boosted our bottom line.",
            name: "Johnathan Lee",
            title: "Marketing Director, Growth Inc.",
            image: "https://i.pravatar.cc/150?img=2"
          },
          {
            quote: "Exceptional customer support and a robust, secure platform. I can't recommend them enough. It's the core of our daily operations.",
            name: "Aisha Khan",
            title: "CEO, Tech Innovators",
            image: "https://i.pravatar.cc/150?img=3"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, [testimonials.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);
  
  // Autoplay functionality
  useEffect(() => {
    if (testimonials.length === 0) return;
    
    const timer = setInterval(() => {
      handleNext();
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(timer);
  }, [testimonials.length, handleNext]);

  if (loading) {
    return (
      <section id="testimonials" className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">Trusted by Teams Worldwide</h2>
          <div className="loading">Loading testimonials...</div>
        </div>
      </section>
    );
  }

  if (error && testimonials.length === 0) {
    return (
      <section id="testimonials" className="section testimonials-section">
        <div className="container">
          <h2 className="section-title">Trusted by Teams Worldwide</h2>
          <div className="error">Error loading testimonials: {error}</div>
        </div>
      </section>
    );
  }

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">Trusted by Teams Worldwide</h2>
        <div className="testimonial-carousel">
          <button className="carousel-nav prev" onClick={handlePrev}>&#10094;</button>
          <div className="testimonial-slider">
            <div className="testimonial-track" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {testimonials.map((testimonial, index) => (
                <div key={testimonial.id || index} className="testimonial-slide">
                  <img src={testimonial.image} alt={testimonial.name} className="testimonial-image" />
                  <p className="testimonial-quote">"{testimonial.quote}"</p>
                  <div className="testimonial-author">
                    <span className="testimonial-name">{testimonial.name}</span>
                    <span className="testimonial-title">{testimonial.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <button className="carousel-nav next" onClick={handleNext}>&#10095;</button>
          <div className="carousel-dots">
             {testimonials.map((_, index) => (
                <span key={index} className={`dot ${currentIndex === index ? 'active' : ''}`} onClick={() => setCurrentIndex(index)}></span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;