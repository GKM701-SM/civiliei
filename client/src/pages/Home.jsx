import React, { useState, useEffect } from 'react';
import { Calendar, Users, Award, ShieldAlert, BookOpen, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import AnnouncementTicker from '../components/AnnouncementTicker';
import '../styles/Pages.css';

const Home = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const annRes = await fetch('http://localhost:5000/api/announcements');
        const annData = await annRes.json();
        setAnnouncements(annData.slice(0, 5)); // Show latest 5

        const evRes = await fetch('http://localhost:5000/api/events');
        const evData = await evRes.json();
        setEvents(evData);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Dynamic Hero Section */}
      <HeroSlider customEvents={events} />

      {/* Announcements Ticker */}
      <AnnouncementTicker announcements={announcements} />

      {/* Welcome & Announcements Board Grid */}
      <section className="section-padding container">
        <div className="home-welcome-grid">
          {/* Welcome Info Box */}
          <div className="welcome-box">
            <h3 style={{ color: '#edaf57ff' }}>Welcome to IE(I) Civil Student Chapter</h3>
            <p>
              The Institution of Engineers (India) Student Chapter stands as a beacon of engineering innovation,
              collaboration, and professional growth on our campus. We are committed to developing a vibrant
              community of creative minds ready to tackle modern challenges.
            </p>
            <p>
              As a student member, you gain access to an extensive network of technical events, expert talks,
              industrial internships, and national design competitions. We bridge the gap between academic study
              and practical field implementation, grooming members for outstanding technical careers.
            </p>
            <div style={{ marginTop: '25px', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <Link to="/about" className="btn btn-primary">
                Read Vision & Mission
              </Link>
              <Link to="/join" className="btn btn-outline">
                Register Now <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Announcements Board Box */}
          <div className="announcements-box">
            <h3 style={{ color: '#ffdd00ff' }}>
              <Calendar size={22} style={{ color: '#ffe600ff' }} />
              Notice Board
            </h3>
            <div className="announcements-list">
              {loading ? (
                <p>Loading notices...</p>
              ) : announcements.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--text-muted)' }}>
                  <ShieldAlert size={36} style={{ marginBottom: '10px' }} />
                  <p>No recent announcements</p>
                </div>
              ) : (
                announcements.map((ann) => (
                  <div key={ann._id} className={`announcement-item ${ann.isImportant ? 'important' : ''}`}>
                    <h4>{ann.title}</h4>
                    <p>{ann.content}</p>
                    <div className="announcement-date">
                      {new Date(ann.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                      {ann.isImportant && ' • Important Notification'}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Chapter Key Stats Section */}
      {/*<section className="section-padding" style={{ background: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container text-center">
          <h2 className="section-title">Chapter Milestones</h2>
          <p className="section-subtitle">
            A glance at our accomplishments and active contribution to engineering education.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', marginTop: '40px' }}>
            <div style={{ padding: '20px' }}>
              <Users size={48} style={{ color: 'var(--accent)', marginBottom: '15px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--primary)' }}>500+</div>
              <div style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Active Members</div>
            </div>
            <div style={{ padding: '20px' }}>
              <Calendar size={48} style={{ color: 'var(--accent)', marginBottom: '15px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--primary)' }}>25+</div>
              <div style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Workshops & Events</div>
            </div>
            <div style={{ padding: '20px' }}>
              <Award size={48} style={{ color: 'var(--accent)', marginBottom: '15px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--primary)' }}>12+</div>
              <div style={{ fontWeight: '600', color: 'var(--text-muted)' }}>National Awards</div>
            </div>
            <div style={{ padding: '20px' }}>
              <BookOpen size={48} style={{ color: 'var(--accent)', marginBottom: '15px' }} />
              <div style={{ fontSize: '2.5rem', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--primary)' }}>5+</div>
              <div style={{ fontWeight: '600', color: 'var(--text-muted)' }}>Technical Panels</div>
            </div>
          </div>
        </div>
      </section>*/}

      {/* Action banner */}
      <section className="section-padding container text-center">
        <div style={{ background: 'linear-gradient(135deg, var(--primary-dark) 0%, var(--primary-light) 100%)', color: 'var(--text-light)', padding: '50px 30px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
          <h3 style={{ fontFamily: 'var(--font-title)', fontSize: '2rem', marginBottom: '15px' }}>
            Ready to shape the future of technology?
          </h3>
          <p style={{ maxWidth: '600px', margin: '0 auto 30px auto', color: 'rgba(255, 255, 255, 0.8)' }}>
            Join our IE(I) chapter today and collaborate on real-world projects, workshops, and build solid credentials.
          </p>
          <Link to="/join" className="btn btn-accent">
            Apply Online for Membership
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
