
import React from 'react';

interface TarotCardDisplayProps {
  cardName: string;
  interpretation: string;
  position: string;
}

const TarotCardDisplay: React.FC<TarotCardDisplayProps> = ({ cardName, interpretation, position }) => {
  // Simple hash function to get a color based on card name for variety
  const stringToColor = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const c = (hash & 0x00FFFFFF).toString(16).toUpperCase();
    return "00000".substring(0, 6 - c.length) + c;
  };

  const cardColor = stringToColor(cardName);

  return (
    <div className="bg-slate-700/70 backdrop-blur-sm rounded-lg shadow-xl p-5 flex flex-col h-full border border-slate-600 hover:border-teal-500/70 transition-colors duration-300 transform hover:scale-105">
      <div 
        className="h-32 sm:h-40 rounded-md mb-4 flex items-center justify-center text-center p-2"
        style={{ 
          background: `linear-gradient(135deg, #${cardColor}aa, #${stringToColor(position)}cc)`,
          borderBottom: `3px solid #${cardColor}`
        }}
      >
        <h3 className="text-lg sm:text-xl font-bold text-white drop-shadow-md">{cardName}</h3>
      </div>
      <p className="text-xs sm:text-sm font-semibold text-teal-300 mb-1">{position}</p>
      <p className="text-sm sm:text-base text-slate-200 leading-relaxed flex-grow">
        {interpretation}
      </p>
    </div>
  );
};

export default TarotCardDisplay;
