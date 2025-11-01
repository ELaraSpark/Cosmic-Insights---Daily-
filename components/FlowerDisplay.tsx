
import React from 'react';

interface FlowerDisplayProps {
  imageUrl: string;
  altText: string;
}

const FlowerDisplay: React.FC<FlowerDisplayProps> = ({ imageUrl, altText }) => {
  return (
    <div className="flex justify-center items-center p-4 bg-gradient-to-br from-yellow-600/30 via-orange-600/30 to-red-600/30 rounded-lg shadow-lg border border-yellow-500/50">
      <img
        src={imageUrl}
        alt={altText}
        className="rounded-lg shadow-2xl max-w-full h-auto md:max-w-md object-contain border-4 border-slate-700"
        style={{ aspectRatio: '1 / 1' }} // Enforce square aspect ratio for the image container
      />
    </div>
  );
};

export default FlowerDisplay;
