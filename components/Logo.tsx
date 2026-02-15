
import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-12 w-auto" }) => {
  return (
    <svg 
      viewBox="0 0 140 46" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      aria-label="UCHVA Global"
    >
      <title>UCHVA Global Logo</title>
      <g>
        {/* UCHVA: Heavy Geometric Sans-Serif */}
        <text 
          x="0" 
          y="34" 
          fill="#0090ff" 
          fontFamily="'Inter', sans-serif" 
          fontWeight="900" 
          fontSize="38" 
          letterSpacing="-1"
        >
          UCHVA
        </text>
        
        {/* global: Rounded, Lowercase, Wide Spacing */}
        <text 
          x="2" 
          y="45" 
          fill="#334155" 
          fontFamily="'Plus Jakarta Sans', sans-serif" 
          fontWeight="700" 
          fontSize="10" 
          letterSpacing="0.38em"
        >
          global
        </text>
      </g>
    </svg>
  );
};
