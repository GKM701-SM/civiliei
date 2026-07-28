import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Pages.css';
import API_BASE from '../config/api';

const DEFAULT_SLIDES = [
  {
    id: 'default-1',
    title: 'Empowering Future Engineers',
    description: 'Welcome to the IE(I) Student Chapter. Bridging the gap between theoretical knowledge and engineering excellence.',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80',
    link: '/about'
  },
  {
    id: 'default-2',
    title: 'Annual Technical Symposium',
    description: 'Showcasing innovation, student projects, and hosting national-level paper presentations.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    link: '/events'
  },
  {
    id: 'default-3',
    title: 'Hands-on Workshops & Bootcamps',
    description: 'Collaborating with industry professionals to deliver industrial training on emerging technologies.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    link: '/events'
  }
];

const HeroSlider = ({ customEvents }) => {
  const [current, setCurrent] = useState(0);
  const [slides, setSlides] = useState(DEFAULT_SLIDES);

  useEffect(() => {
    // If the admin has added custom events with images, prepend them to the slider
    if (customEvents && customEvents.length > 0) {
      const eventSlides = customEvents
        .filter(event => event.image)
        .slice(0, 3)
        .map(event => ({
          id: event._id,
          title: event.title,
          description: event.description.length > 120 ? `${event.description.substring(0, 120)}...` : event.description,
          image: `${API_BASE}${event.image}`,
          link: '/events'
        }));
      
      if (eventSlides.length > 0) {
        setSlides([...eventSlides, ...DEFAULT_SLIDES.slice(0, 3 - eventSlides.length)]);
      }
    }
  }, [customEvents]);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000); // Change slide every 6 seconds

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const setSlide = (index) => {
    setCurrent(index);
  };

  if (!slides || slides.length === 0) return null;

  return (
    <div className="hero-slider-container">
      {slides.map((slide, index) => (
        <div 
          className={`hero-slide ${index === current ? 'active' : ''}`} 
          key={slide.id}
        >
          {index === current && (
            <>
              <img src={slide.image} alt={slide.title} className="slide-img" />
              <div className="slide-content">
                <h2>{slide.title}</h2>
                <p>{slide.description}</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px' }}>
                  <Link to={slide.link} className="btn btn-accent">
                    Explore Details
                  </Link>
                  <a href="https://www.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ borderColor: 'var(--text-light)', color: 'var(--text-light)' }}>
                    Join Our Chapter
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      ))}

      {/* Manual Arrow Controls */}
      <button className="slider-arrow prev" onClick={prevSlide} aria-label="Previous Slide">
        <ChevronLeft size={24} />
      </button>
      <button className="slider-arrow next" onClick={nextSlide} aria-label="Next Slide">
        <ChevronRight size={24} />
      </button>

      {/* Slide Indicators / Dots */}
      <div className="slider-controls">
        {slides.map((_, index) => (
          <button 
            key={index} 
            className={`slider-dot ${index === current ? 'active' : ''}`}
            onClick={() => setSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
