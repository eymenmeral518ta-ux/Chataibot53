
import React from 'react';

interface LogoProps {
    isLoader?: boolean;
}

const Logo: React.FC<LogoProps> = ({ isLoader = false }) => {
  return (
    <div className={`w-10 h-10 flex items-center justify-center ${isLoader ? 'animate-spin' : ''}`}>
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#22d3ee', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
          </linearGradient>
        </defs>
        <g filter="url(#glow)">
          <path
            d="M50 10 C 27.9 10, 10 27.9, 10 50 C 10 72.1, 27.9 90, 50 90 C 72.1 90, 90 72.1, 90 50 C 90 38.6 84.8 28.5 76.5 21.5"
            fill="none"
            stroke="url(#logoGradient)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="50" cy="50" r="10" fill="url(#logoGradient)" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
