import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import '../styles/Pages.css';
import API_BASE from '../config/api';

const DEFAULT_GALLERY = [
  {
    _id: 'default-g1',
    title: 'Smart IoT Hackathon',
    category: 'Competitions',
    image: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=600&q=80',
    date: new Date()
  },
  {
    _id: 'default-g2',
    title: 'PLC Automation Seminar',
    category: 'Seminars',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
    date: new Date()
  },
  {
    _id: 'default-g3',
    title: 'Aeromodelling Workshop',
    category: 'Workshops',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    date: new Date()
  },
  {
    _id: 'default-g4',
    title: 'Annual Project Expo',
    category: 'Competitions',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
    date: new Date()
  }
];

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeImage, setActiveImage] = useState(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/gallery`);
        const data = await res.json();
        
        if (data && data.length > 0) {
          setGalleryItems(data);
        } else {
          setGalleryItems(DEFAULT_GALLERY);
        }
      } catch (err) {
        console.error("Error fetching gallery:", err);
        setGalleryItems(DEFAULT_GALLERY);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // Filter items
  const filteredItems = activeFilter === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  // Get unique categories for filters
  const categories = ['All', ...new Set(galleryItems.map(item => item.category))];

  const handleOpenLightbox = (item) => {
    setActiveImage(item);
  };

  const handleCloseLightbox = () => {
    setActiveImage(null);
  };

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>Chapter Gallery</h1>
          <p>Memorable moments from our workshops, technical symposiums, and student activities.</p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding container">
        {/* Category Filters */}
        <div className="gallery-filter-bar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <p>Loading gallery...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No images found in this category.</p>
          </div>
        ) : (
          <div className="gallery-grid">
            {filteredItems.map((item) => {
              const imageSrc = item.image.startsWith('http') ? item.image : `${API_BASE}${item.image}`;
              return (
                <div 
                  key={item._id} 
                  className="gallery-item"
                  onClick={() => handleOpenLightbox(item)}
                >
                  <img src={imageSrc} alt={item.title} loading="lazy" />
                  <div className="gallery-overlay">
                    <h4>{item.title}</h4>
                    <p>{item.category}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Lightbox Overlay */}
      {activeImage && (
        <div className="lightbox-modal animate-fade-in" onClick={handleCloseLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={handleCloseLightbox}>
              <X size={30} />
            </button>
            <img 
              src={activeImage.image.startsWith('http') ? activeImage.image : `${API_BASE}${activeImage.image}`} 
              alt={activeImage.title} 
              className="lightbox-img" 
            />
            <div className="lightbox-caption">
              <h4>{activeImage.title}</h4>
              <p>{activeImage.category} • {new Date(activeImage.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
