import React, { useState, useEffect } from 'react';
import { Award as AwardIcon, Calendar, Trophy } from 'lucide-react';
import '../styles/Pages.css';
import API_BASE from '../config/api';

const DEFAULT_AWARDS = [
  {
    _id: 'default-aw1',
    title: 'Outstanding Student Chapter Award',
    recipient: 'IE(I) Student Chapter Campus',
    description: 'Conferred by the Institution of Engineers (India) headquarters for outstanding contributions to skill development and hosting national engineering workshops.',
    date: new Date('2026-04-12'),
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 'default-aw2',
    title: 'National Innovator of the Year',
    recipient: 'Anjali Verma (Final Year Electrical)',
    description: 'Awarded first place in the National Design Challenge for developing a low-cost IoT smart solar grid synchronization device.',
    date: new Date('2026-05-18'),
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80'
  }
];

const Awards = () => {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAwards = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/awards`);
        const data = await res.json();
        
        if (data && data.length > 0) {
          setAwards(data);
        } else {
          setAwards(DEFAULT_AWARDS);
        }
      } catch (err) {
        console.error("Error fetching awards:", err);
        setAwards(DEFAULT_AWARDS);
      } finally {
        setLoading(false);
      }
    };

    fetchAwards();
  }, []);

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>Awards & Recognitions</h1>
          <p>Celebrating the technical achievements, design wins, and honors received by our chapter and its members.</p>
        </div>
      </section>

      {/* Awards Section */}
      <section className="section-padding container">
        {loading ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <p>Loading awards...</p>
          </div>
        ) : awards.length === 0 ? (
          <div className="text-center" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No awards listed yet.</p>
          </div>
        ) : (
          <div className="awards-grid">
            {awards.map((award) => {
              const imageSrc = award.image 
                ? (award.image.startsWith('http') ? award.image : `${API_BASE}${award.image}`)
                : null;
              
              return (
                <div key={award._id} className="card award-card">
                  <div className="award-badge-icon">
                    <Trophy size={36} />
                  </div>
                  <h3>{award.title}</h3>
                  <div className="award-recipient">
                    Won by: {award.recipient || 'IE(I) Student Chapter'}
                  </div>
                  <div className="announcement-date" style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                    <Calendar size={14} />
                    {new Date(award.date).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric'
                    })}
                  </div>
                  
                  {imageSrc && (
                    <div className="award-img-wrap">
                      <img src={imageSrc} alt={award.title} className="award-img" />
                    </div>
                  )}
                  
                  <p className="award-desc">{award.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Awards;
