
import React from 'react';
import { ZodiacSign } from '../types';

interface ZodiacSelectorProps {
  signs: ZodiacSign[];
  selectedSign: ZodiacSign | null;
  onSignSelect: (sign: ZodiacSign) => void;
}

const ZodiacButton: React.FC<{sign: ZodiacSign, isSelected: boolean, onClick: () => void}> = ({ sign, isSelected, onClick }) => {
  const baseClasses = "px-4 py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 ease-in-out shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-opacity-50";
  const selectedClasses = "bg-gradient-to-r from-purple-500 to-indigo-600 text-white ring-purple-400 scale-105 shadow-purple-500/50";
  const unselectedClasses = "bg-slate-700 hover:bg-slate-600 text-slate-200 ring-slate-500";

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      aria-pressed={isSelected}
    >
      {sign}
    </button>
  )
}

const ZodiacSelector: React.FC<ZodiacSelectorProps> = ({ signs, selectedSign, onSignSelect }) => {
  return (
    <div className="mb-8 p-6 bg-slate-800 bg-opacity-50 backdrop-blur-md rounded-xl shadow-2xl">
      <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
        Choose Your Zodiac Sign
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
        {signs.map((sign) => (
          <ZodiacButton 
            key={sign}
            sign={sign}
            isSelected={selectedSign === sign}
            onClick={() => onSignSelect(sign)}
          />
        ))}
      </div>
    </div>
  );
};

export default ZodiacSelector;
