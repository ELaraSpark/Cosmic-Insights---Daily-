
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full py-8 mt-12 text-center border-t border-slate-700">
      <p className="text-sm text-slate-400">
        &copy; {new Date().getFullYear()} Cosmic Insights. Powered by starlight and Gemini API.
      </p>
    </footer>
  );
};

export default Footer;
