import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Info } from 'lucide-react';
import '../styles/HeaderFooter.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        {/* Footer Info Column */}
        <div className="footer-info">
          <h3>
            <Info size={24} style={{ color: 'var(--accent)' }} />
            About IE(I) Chapter
          </h3>
          <p>
            The Institution of Engineers (India) is the national organization of engineers in India. 
            Our Student Chapter aims to promote engineering values, facilitate technical events, workshops, 
            and foster innovative collaborations among aspiring engineers.
          </p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/awards">Awards</Link></li>
            <li><Link to="/panel">Chapter Panel</Link></li>
            <li><Link to="/join">Join Us</Link></li>
          </ul>
        </div>

        {/* Contact details Column */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <MapPin size={20} />
            <span>
              IE(I) Student Chapter, Engineering Campus, Room 402, Block B, Main Road, New Delhi, India - 110001
            </span>
          </div>
          <div className="contact-item">
            <Phone size={20} />
            <span>+91 98765 43210, +91 11 2345 6789</span>
          </div>
          <div className="contact-item">
            <Mail size={20} />
            <span>iei.studentchapter@email.com</span>
          </div>
        </div>
      </div>

      {/* Disclaimers & Copyright */}
      <div className="container footer-bottom">
        <div>
          &copy; {new Date().getFullYear()} IE(I) Student Chapter. All rights reserved.
        </div>
        <div className="disclaimer-text">
          <strong>Disclaimer:</strong> This is a student-run chapter website. The contents, views, and activities 
          displayed here belong to the student body and do not necessarily reflect the official stances of the 
          central Institution of Engineers (India) headquarters. All student details collected in the 'Join Us' 
          portal are stored securely for recruitment purposes only.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
