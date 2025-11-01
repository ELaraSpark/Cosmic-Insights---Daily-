
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="p-4 my-4 bg-red-700/50 border border-red-500 text-red-100 rounded-lg shadow-md flex items-center space-x-3">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <div>
        <h4 className="font-semibold">Cosmic Hiccup!</h4>
        <p className="text-sm">{message}</p>
      </div>
    </div>
  );
};

export default ErrorDisplay;
