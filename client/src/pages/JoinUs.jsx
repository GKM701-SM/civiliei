import React, { useEffect } from 'react';
import { ExternalLink } from 'lucide-react';
import '../styles/Pages.css';

const JoinUs = () => {
  useEffect(() => {
    window.location.href = "https://www.google.com";
  }, []);

  return (
    <div className="animate-fade-in text-center container" style={{ paddingTop: '150px', paddingBottom: '100px', minHeight: '60vh' }}>
      <h2>Redirecting to External Registration Form...</h2>
      <p style={{ marginTop: '15px', color: 'var(--text-muted)', fontSize: '1.1rem' }}>
        If you are not redirected automatically within a few seconds,{' '}
        <a 
          href="https://www.google.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 'bold' }}
        >
          click here to open the registration link <ExternalLink size={16} style={{ display: 'inline', verticalAlign: 'middle' }} />
        </a>.
      </p>
    </div>
  );
};

export default JoinUs;
