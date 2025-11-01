
import React from 'react';

interface HoroscopeDisplayProps {
  text: string;
}

const HoroscopeDisplay: React.FC<HoroscopeDisplayProps> = ({ text }) => {
  return (
    <div className="p-6 bg-gradient-to-br from-purple-600/30 via-pink-600/30 to-red-600/30 rounded-lg shadow-lg border border-purple-500/50">
      <p className="text-lg leading-relaxed text-slate-100 whitespace-pre-line">
        {text}
      </p>
    </div>
  );
};

export default HoroscopeDisplay;
