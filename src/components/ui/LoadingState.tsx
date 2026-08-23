import React from 'react';

interface LoadingStateProps {
  label?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ label = 'Loading Preparation Matrix...' }) => {
  return (
    <div className="w-full py-16 flex flex-col items-center justify-center space-y-4 animate-in fade-in duration-200">
      <div className="relative w-12 h-12 flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl border-2 border-sky-200 border-t-sky-500 animate-spin" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#0EA5E9] animate-pulse" />
      </div>
      <p className="text-xs font-extrabold text-[#0F172A] tracking-wide uppercase font-heading">{label}</p>
    </div>
  );
};
