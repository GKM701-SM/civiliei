import React, { useState, useEffect } from 'react';
import { ShieldCheck, Mail } from 'lucide-react';
import '../styles/Pages.css';
import API_BASE from '../config/api';

const DEFAULT_PANEL = [
  {
    _id: 'default-pm1',
    name: 'Dr. Ramesh Kumar',
    designation: 'Faculty Advisor',
    order: 1,
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80'
  },
  {
    _id: 'default-pm2',
    name: 'Aarav Gupta',
    designation: 'Student President',
    order: 2,
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80'
  },
  {
    _id: 'default-pm3',
    name: 'Riya Sen',
    designation: 'Vice President',
    order: 3,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
  },
  {
    _id: 'default-pm4',
    name: 'Kabir Mehta',
    designation: 'General Secretary',
    order: 4,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
  }
];

const Panel = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPanel = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/panel`);
        const data = await res.json();
        
        if (data && data.length > 0) {
          setMembers(data);
        } else {
          setMembers(DEFAULT_PANEL);
        }
      } catch (err) {
        console.error("Error fetching panel members:", err);
        setMembers(DEFAULT_PANEL);
      } finally {
        setLoading(false);
      }
    };

    fetchPanel();
  }, []);

  return (
    <div className="animate-fade-in" style={{ paddingTop: '80px' }}>
      {/* Banner */}
      <section className="page-banner">
        <div className="container">
          <h1>Executive Panel</h1>
          <p>The student leaders, coordinators, and faculty advisors directing the operations of our IE(I) chapter.</p>
        </div>
      </section>

      {/* Panel grid section */}
      <section className="section-padding container">
        {loading ? (
          <div className="text-center" style={{ padding: '40px' }}>
            <p>Loading committee...</p>
          </div>
        ) : members.length === 0 ? (
          <div className="text-center" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
            <p style={{ color: 'var(--text-muted)' }}>No panel members listed.</p>
          </div>
        ) : (
          <div className="panel-grid">
            {members.map((member) => {
              const imageSrc = member.image 
                ? (member.image.startsWith('http') ? member.image : `${API_BASE}${member.image}`)
                : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80'; // generic avatar placeholder
              
              return (
                <div key={member._id} className="card panel-card">
                  <div className="panel-avatar-wrap">
                    <img src={imageSrc} alt={member.name} className="panel-avatar" />
                  </div>
                  <h3>{member.name}</h3>
                  <div className="panel-designation">{member.designation}</div>
                  
                  <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--color-success)' }} />
                    <span style={{ fontSize: '0.8rem', fontWeight: '500' }}>Verified Chapter Official</span>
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

export default Panel;
