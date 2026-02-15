
import React from 'react';

interface BackgroundDecorationsProps {
  color?: string;
  className?: string;
}

export const BackgroundDecorations: React.FC<BackgroundDecorationsProps> = ({ 
  color = 'text-slate-200',
  className = '' 
}) => {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Top Left Pattern */}
      <svg 
        className={`absolute -left-[300px] -top-[300px] w-[900px] h-[900px] ${color} opacity-60`} 
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <mask id="fadeMask1">
            <radialGradient id="grad1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="60%" stopColor="white" stopOpacity="0.5" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </mask>
        </defs>
        <g mask="url(#fadeMask1)">
          {[...Array(24)].map((_, i) => {
            const r = 40 + i * 28;
            return (
              <circle 
                key={i} 
                cx="400" 
                cy="400" 
                r={r} 
                stroke="currentColor" 
                strokeWidth="2.5" 
                strokeDasharray={`0 ${15 + i * 0.8}`} 
                strokeLinecap="round" 
              />
            );
          })}
        </g>
      </svg>

      {/* Right Side Pattern */}
      <svg 
        className={`absolute -right-[400px] top-[20%] w-[1000px] h-[1000px] ${color} opacity-60`} 
        viewBox="0 0 800 800"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <mask id="fadeMask2">
            <radialGradient id="grad2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="60%" stopColor="white" stopOpacity="0.5" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
          </mask>
        </defs>
        <g mask="url(#fadeMask2)">
          {[...Array(24)].map((_, i) => {
             const r = 40 + i * 28;
             return (
              <circle 
                key={i} 
                cx="400" 
                cy="400" 
                r={r} 
                stroke="currentColor" 
                strokeWidth="2.5"
                strokeDasharray={`0 ${15 + i * 0.8}`} 
                strokeLinecap="round" 
              />
             );
          })}
        </g>
      </svg>
    </div>
  );
};
