import React from 'react';
import { Pencil, Search } from 'lucide-react';

export default function ThemeToggle({ mode, setMode }) {
  const isTA = mode === 'ta';

  return (
    <div className="toggle-wrapper">
      <div 
        className="toggle-container"
        onClick={() => setMode(isTA ? 'ra' : 'ta')}
        role="button"
        tabIndex={0}
        aria-label={`Switch to ${isTA ? 'Research Assistant' : 'Teaching Assistant'}`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            setMode(isTA ? 'ra' : 'ta');
          }
        }}
      >
        <div className={`toggle-slider ${mode}`} />
        
        <button 
          className={`toggle-btn ${isTA ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setMode('ta');
          }}
          type="button"
        >
          <Pencil size={16} />
          TA Agent
        </button>

        <button 
          className={`toggle-btn ${!isTA ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            setMode('ra');
          }}
          type="button"
        >
          <Search size={16} />
          RA Agent
        </button>
      </div>
    </div>
  );
}
