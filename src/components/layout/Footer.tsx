import React from 'react';
import { Phase1Route } from '../../types';

interface FooterProps {
  onNavigate: (route: Phase1Route) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-20 relative overflow-hidden">
      
      {/* Architectural blueprint background lines */}
      <div className="absolute inset-0 bg-blueprint-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-[#0EA5E9] text-white flex items-center justify-center font-extrabold text-sm shadow-sky-glow">
                ⚡
              </div>
              <span className="text-base font-extrabold text-[#0F172A] tracking-tight font-heading">PrepMatrix</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Study what companies asked before. Discover repeated patterns. Predict what matters next.
            </p>
            <span className="inline-block text-[10px] font-extrabold text-[#0EA5E9] bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
              Placement Season 2026–2027 Active
            </span>
          </div>

          {/* Core Routes */}
          <div className="space-y-2 text-xs">
            <h4 className="font-extrabold text-[#0F172A] uppercase tracking-wider text-[11px]">Product Navigation</h4>
            <ul className="space-y-1.5 text-slate-500 font-medium">
              <li>
                <button onClick={() => onNavigate('/')} className="hover:text-[#0EA5E9] transition-colors">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/companies')} className="hover:text-[#0EA5E9] transition-colors">
                  Target Companies Vault
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/practice')} className="hover:text-[#0EA5E9] transition-colors">
                  Practice Arena
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('/predictions')} className="hover:text-[#0EA5E9] transition-colors">
                  AI Pattern Predictions
                </button>
              </li>
            </ul>
          </div>

          {/* Featured Company Tracks */}
          <div className="space-y-2 text-xs">
            <h4 className="font-extrabold text-[#0F172A] uppercase tracking-wider text-[11px]">Top Hiring Tracks</h4>
            <ul className="space-y-1.5 text-slate-500 font-medium">
              <li><button onClick={() => onNavigate('/companies')} className="hover:text-[#0EA5E9]">Atlassian SDE Track</button></li>
              <li><button onClick={() => onNavigate('/companies')} className="hover:text-[#0EA5E9]">Google Software Engineer Track</button></li>
              <li><button onClick={() => onNavigate('/companies')} className="hover:text-[#0EA5E9]">Goldman Sachs Analyst Track</button></li>
              <li><button onClick={() => onNavigate('/companies')} className="hover:text-[#0EA5E9]">Amazon SDE-1 Drive Track</button></li>
            </ul>
          </div>

          {/* Legal & Standards */}
          <div className="space-y-2 text-xs">
            <h4 className="font-extrabold text-[#0F172A] uppercase tracking-wider text-[11px]">Identity & Standards</h4>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              PrepMatrix enforces clear distinction between alumni-verified papers and sample practice models.
            </p>
            <div className="pt-2 text-[10px] text-slate-400 font-mono">
              Identity: Prepare → Practice → Placement
            </div>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>&copy; 2026 PrepMatrix Platform. All rights reserved.</span>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-[#0EA5E9] font-bold">Light Cool-White System</span>
            <span>•</span>
            <span>Accessibility Baseline WCAG 2.1</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
