import React from 'react';
import { GraduationCap, Microscope, BookOpen, Database } from 'lucide-react';

export default function AgentHeader({ mode }) {
  const isTA = mode === 'ta';

  return (
    <div className="logo-container">
      <div className="logo-icon">
        {isTA ? (
          <GraduationCap size={24} style={{ animation: 'bounce 2s infinite' }} />
        ) : (
          <Microscope size={24} style={{ animation: 'pulse 2s infinite' }} />
        )}
      </div>
      <div className="logo-text">
        <h1>{isTA ? 'TA Homework Engine' : 'RA Summary Assistant'}</h1>
        <p>{isTA ? 'MIT Classroom Portal' : 'Academic Research Hub'}</p>
      </div>
    </div>
  );
}
