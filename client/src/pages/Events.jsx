import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Search, ExternalLink } from 'lucide-react';
import '../styles/Pages.css';
import API_BASE from '../config/api';

const DEFAULT_EVENTS = [
  {
    _id: 'default-ev1',
    title: 'AI & Deep Learning Bootcamp',
    description: 'A comprehensive 2-day workshop focused on foundational artificial intelligence, regression, CNNs, and NLP architectures with Python.',
    date: new Date('2026-08-15T09:30:00'),
    location: 'Main Seminar Hall',
    image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 'default-ev2',
    title: 'National Robotics Challenge',
    description: 'Autonomous line-follower and robo-soccer competitions. Put your hardware integration and programming skills to the test.',
    date: new Date('2026-09-22T10:00:00'),
    location: 'Open Indoor Arena',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 'default-ev3',
    title: 'CAD Modelling Workshop',
    description: 'Learn rapid prototyping and design concepts using professional SolidWorks and AutoCAD interfaces led by veteran design experts.',
    date: new Date('2026-10-05T14:00:00'),
    location: 'CAD Lab 202',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
  }
];

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/events`);
        const data = await res.json();
        
        if (data && data.length > 0) {
          setEvents(data);
        } else {
          setEvents(DEFAULT_EVENTS);
        }
      } catch (err) {
        console.error("Error fetching events:", err);
        setEvents(DEFAULT_EVENTS);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>Chapter Events</h1>
          <p>Join our technical symposiums, hands-on workshops, webinars, and expert sessions.</p>
        </div>
      </section>

      {/* Events Grid section */}
      <section className="section-padding container">
        {/* Search Bar */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '35px' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: '350px' }}>
            <input 
              type="text" 
              placeholder="Search events..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 40px 12px 15px',
                borderRadius: '30px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                background: 'var(--bg-card)',
                color: 'var(--text-main)',
                fontSize: '0.95rem'
              }}
            />
            <Search 
              size={18} 
              style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'y(-50%)',
                marginTop: '-9px',
                color: 'var(--text-muted)'
              }} 
            />
          </div>
        </div>

        {loading ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <p>Loading events...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No events found matching your search.</p>
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((event) => {
              const imageSrc = event.image 
                ? (event.image.startsWith('http') ? event.image : `${API_BASE}${event.image}`)
                : 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80';
              
              return (
                <div key={event._id} className="card event-card">
                  <div className="event-img-wrap">
                    <img src={imageSrc} alt={event.title} className="event-img" />
                    <div className="event-date-badge">
                      {new Date(event.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </div>
                  </div>
                  
                  <div className="event-info">
                    <h3>{event.title}</h3>
                    <div className="event-meta">
                      <span>
                        <Calendar size={14} />
                        {new Date(event.date).toLocaleDateString('en-US', {
                          weekday: 'short',
                          year: 'numeric'
                        })}
                      </span>
                      <span>
                        <MapPin size={14} />
                        {event.location}
                      </span>
                    </div>
                    <p className="event-desc">{event.description}</p>
                    {event.registrationLink && (
                      <div style={{ marginTop: '15px' }}>
                        <a 
                          href={event.registrationLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="btn btn-accent"
                          style={{ width: '100%', justifyContent: 'center' }}
                        >
                          Register Now <ExternalLink size={16} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Events;
