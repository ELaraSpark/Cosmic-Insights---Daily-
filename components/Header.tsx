
import React from 'react';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="w-full py-6 mb-8 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
        {title}
      </h1>
      <p className="mt-2 text-lg text-slate-300">Your daily dose of celestial guidance.</p>
    </header>
  );
};

export default Header;
