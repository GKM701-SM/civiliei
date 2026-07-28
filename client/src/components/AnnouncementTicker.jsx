import React from 'react';
import { Megaphone } from 'lucide-react';
import '../styles/Pages.css';

const AnnouncementTicker = ({ announcements }) => {
  // Fallback default message if no announcements exist in database
  const getTickerText = () => {
    if (!announcements || announcements.length === 0) {
      return [
        { id: 1, text: "Welcome to the new IE(I) Student Chapter Portal! Click 'Join Us' to register.", registrationLink: "https://www.google.com" },
        { id: 2, text: "Upcoming Orientation Program scheduled for next Monday. All registered students please attend." }
      ];
    }
    return announcements.map((ann) => ({
      id: ann._id,
      text: `${ann.title} - ${ann.content}`,
      registrationLink: ann.registrationLink
    }));
  };

  const tickerItems = getTickerText();

  return (
    <div className="notice-board-section">
      <div className="container ticker-wrap">
        <div className="ticker-title">
          <Megaphone size={14} />
          Announcements
        </div>
        <div className="ticker-content">
          <div className="ticker-text" style={{ animationDuration: `${Math.max(tickerItems.length * 10, 20)}s` }}>
            {/* Double the list to create a seamless infinite loop */}
            {[...tickerItems, ...tickerItems].map((item, idx) => (
              <span key={`${item.id}-${idx}`}>
                {item.text}
                {item.registrationLink && (
                  <a 
                    href={item.registrationLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    style={{ marginLeft: '8px', color: '#ffdd00', textDecoration: 'underline', fontWeight: 'bold' }}
                  >
                    [Register Here ↗]
                  </a>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementTicker;
