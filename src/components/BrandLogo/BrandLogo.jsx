import React from 'react';
import './BrandLogo.css';

export function BrandLogo({ variant = 'dark', size = 'md', showSubtitle = false }) {
  const isLight = variant === 'light';

  return (
    <div className={`brand-logo brand-logo--${size} ${isLight ? 'brand-logo--light' : 'brand-logo--dark'}`}>
      <div className="brand-logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bMoveisRed" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E12534" />
              <stop offset="100%" stopColor="#9B1420" />
            </linearGradient>
          </defs>
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="12"
            fill={isLight ? '#15151A' : '#0B0B0E'}
            stroke="url(#bMoveisRed)"
            strokeWidth="2"
          />
          <path
            d="M15 13H26.5C30.8 13 33.5 15.4 33.5 18.8C33.5 21.2 32.1 22.9 29.8 23.7C32.7 24.4 34.4 26.6 34.4 29.5C34.4 33.1 31.4 35.6 26.9 35.6H15V13ZM20.4 21.9H25.9C27.8 21.9 28.9 20.9 28.9 19.3C28.9 17.8 27.8 16.8 25.9 16.8H20.4V21.9ZM20.4 31.7H26.4C28.4 31.7 29.6 30.6 29.6 28.9C29.6 27.2 28.4 26.1 26.4 26.1H20.4V31.7Z"
            fill="#FFFFFF"
          />
          <circle cx="36" cy="13" r="3.2" fill="#E12534" />
        </svg>
      </div>
      <div className="brand-logo__text">
        <span className="brand-logo__name">
          B <span className="brand-logo__accent">Móveis</span>
        </span>
        {showSubtitle && (
          <span className="brand-logo__subtitle">Móveis &amp; Eletrodomésticos</span>
        )}
      </div>
    </div>
  );
}
