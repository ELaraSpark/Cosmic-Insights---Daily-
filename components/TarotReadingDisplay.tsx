
import React from 'react';
import { TarotCardData } from '../types';
import TarotCardDisplay from './TarotCardDisplay';

interface TarotReadingDisplayProps {
  cards: TarotCardData[];
}

const TarotReadingDisplay: React.FC<TarotReadingDisplayProps> = ({ cards }) => {
  if (!cards || cards.length === 0) {
    return <p className="text-center text-slate-400">The cards are still being shuffled...</p>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <TarotCardDisplay 
          key={index} 
          cardName={card.cardName} 
          interpretation={card.interpretation}
          position={card.position || `Card ${index + 1}`}
        />
      ))}
    </div>
  );
};

export default TarotReadingDisplay;
