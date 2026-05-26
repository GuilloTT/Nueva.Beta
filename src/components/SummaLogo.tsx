import React from 'react';

interface SummaLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'fuchsia';
  showText?: boolean;
  size?: number;
}

export default function SummaLogo({
  className = '',
  variant = 'light',
  showText = true,
  size = 64
}: SummaLogoProps) {
  const isDarkBg = variant === 'dark';
  const pinkColor = '#ff076f';
  const logoColor = variant === 'light' ? '#ffffff' : '#666665';

  return (
    <div className={`flex flex-col items-center justify-center text-center select-none ${className}`}>
      {/* 5-Petal Leaf Icon */}
      <svg
        width={size}
        height={size * 0.9}
        viewBox="0 0 100 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-500 hover:scale-110 drop-shadow-[0_4px_10px_rgba(255,7,111,0.15)]"
      >
        {/* Leftmost petal */}
        <path
          d="M 32,54 C 20,44 24,25 40,25 C 44,28 46,38 38,54 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
          opacity="0.85"
        />
        {/* Inner-left petal */}
        <path
          d="M 40,58 C 30,38 36,20 48,16 C 51,23 51,38 44,58 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
          opacity="0.95"
        />
        {/* Center main petal */}
        <path
          d="M 50,62 C 44,32 50,8 56,10 C 62,10 58,32 50,65 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
        />
        {/* Inner-right petal */}
        <path
          d="M 60,58 C 70,38 64,20 52,16 C 49,23 49,38 56,58 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
          opacity="0.95"
        />
        {/* Rightmost petal */}
        <path
          d="M 68,54 C 80,44 76,25 60,25 C 56,28 54,38 62,54 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
          opacity="0.85"
        />
        {/* Small center stem base */}
        <path
          d="M 44,59 Q 50,63 56,59 Q 52,69 48,68 Z"
          fill={variant === 'fuchsia' ? pinkColor : logoColor}
        />
      </svg>

      {showText && (
        <div className="mt-3 flex flex-col items-center">
          <div className="font-display text-4xl tracking-[0.05em] flex items-center leading-none uppercase">
            <span className={variant === 'fuchsia' ? 'text-white' : 'text-text-main font-semibold'} style={{ fontFamily: 'Bebas Neue' }}>GRUPO</span>
            <span className="font-bold flex items-center" style={{ color: pinkColor, fontFamily: 'Bebas Neue' }}>
              <span className="mx-1 text-xs">•</span>SUMMA
            </span>
          </div>
          <span
            className="text-[10px] tracking-[0.25em] font-display font-medium text-text-muted mt-2 uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            Tours & Experiences
          </span>
          <span
            className="text-[9px] tracking-wider font-display font-semibold text-white mt-3 px-3.5 py-1.5 bg-[#ff076f] rounded-full border border-white/10 select-none shadow-md inline-block uppercase"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            #CreadoresdeExperienciasBA
          </span>
        </div>
      )}
    </div>
  );
}
