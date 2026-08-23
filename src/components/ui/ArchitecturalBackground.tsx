import React from 'react';

interface ArchitecturalBackgroundProps {
  variant?: 'subtle-grid' | 'data-pathways' | 'building-silhouettes';
  className?: string;
}

export const ArchitecturalBackground: React.FC<ArchitecturalBackgroundProps> = ({ 
  variant = 'subtle-grid', 
  className = '' 
}) => {
  return (
    <div className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}>
      
      {/* 1. Atmospheric Soft Radial Sky Glow */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[400px] bg-gradient-radial-glow opacity-60 pointer-events-none" />

      {/* 2. Architectural Blueprint Thin Lines */}
      {variant === 'subtle-grid' && (
        <div className="absolute inset-0 bg-blueprint-grid opacity-30" />
      )}

      {/* 3. Abstract Technical Data Pathways & Blueprint Structural SVG Motifs */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#6366F1" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {/* Structural Blueprint Grid Lines */}
        <line x1="10%" y1="0" x2="10%" y2="100%" stroke="#BAE6FD" strokeWidth="0.75" strokeDasharray="4 8" />
        <line x1="90%" y1="0" x2="90%" y2="100%" stroke="#BAE6FD" strokeWidth="0.75" strokeDasharray="4 8" />

        {/* Interconnected Technical Data Nodes */}
        <g transform="translate(40, 80)">
          <path d="M 0,40 L 120,40 L 180,100 L 360,100" fill="none" stroke="url(#skyGrad)" strokeWidth="1.5" />
          <circle cx="120" cy="40" r="3" fill="#0EA5E9" />
          <circle cx="180" cy="100" r="3" fill="#6366F1" />
          <circle cx="360" cy="100" r="3.5" fill="#0EA5E9" />
        </g>

        <g transform="translate(800, 140)">
          <path d="M 200,0 L 100,80 L 0,80" fill="none" stroke="url(#skyGrad)" strokeWidth="1.5" />
          <circle cx="100" cy="80" r="3" fill="#38BDF8" />
        </g>
      </svg>
    </div>
  );
};
