import React from 'react';
import { Megaphone } from 'lucide-react';
import '../styles/Pages.css';

const AnnouncementTicker = ({ announcements }) => {
  // Fallback default message if no announcements exist in database
  const getTickerText = () => {
    if (!announcements || announcements.length === 0) {
      return [
        { id: 1, text: "Welcome to the new IE(I) Student Chapter Portal! Submit registrations via the 'Join Us' page." },
        { id: 2, text: "Upcoming Orientation Program scheduled for next Monday. All registered students please attend." }
      ];
    }
    return announcements.map((ann) => ({
      id: ann._id,
      text: `${ann.title} - ${ann.content}`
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
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementTicker;
