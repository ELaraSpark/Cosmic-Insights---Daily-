
import React from 'react';

interface LandingPageProps {
  onProceed: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onProceed }) => {
  return (
    <div className="flex flex-col items-center justify-center flex-grow text-center p-4 animate-fadeIn">
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1.5s ease-out forwards;
        }
      `}</style>
      <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-4">
        Cosmic Insights Daily
      </h1>
      <p className="mt-2 text-lg sm:text-xl text-slate-300 mb-12 max-w-md">
        Unlock the secrets of the stars. Your daily horoscope, tarot reading, and cosmic flower await.
      </p>
      <button
        onClick={onProceed}
        className="px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-lg rounded-full shadow-lg shadow-purple-500/50 transform hover:scale-110 hover:shadow-2xl transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-purple-300"
      >
        Enter the Cosmos
      </button>
    </div>
  );
};

export default LandingPage;
