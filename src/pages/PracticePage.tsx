import React, { useState } from 'react';
import { Code2, Search, Filter, CheckCircle2, Zap, Brain, ChevronRight, HelpCircle } from 'lucide-react';
import { Phase1Route, PracticeProblem } from '../types';
import { mockPracticeProblems } from '../data/prepMatrixData';

interface PracticePageProps {
  onNavigate: (route: Phase1Route) => void;
}

export const PracticePage: React.FC<PracticePageProps> = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProblem, setSelectedProblem] = useState<PracticeProblem>(mockPracticeProblems[0]);

  const categories = ['All', 'DSA', 'System Design', 'CS Core', 'Aptitude'];

  const filteredProblems = selectedCategory === 'All'
    ? mockPracticeProblems
    : mockPracticeProblems.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 text-[#0EA5E9] text-xs font-extrabold border border-sky-200">
            <Code2 className="w-3.5 h-3.5" />
            <span>Placement Practice Arena</span>
          </div>
          <h1 className="text-2xl font-extrabold text-[#0F172A] font-heading">High-Yield Practice Problems</h1>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Practice handpicked DSA challenges, system design prompts, CS core theory, and aptitude shortcuts asked in Tier-1 placement drives.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-center">
            <span className="text-xl font-extrabold text-[#0EA5E9] font-heading">218 Solved</span>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Progress</p>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition-all shrink-0 ${
              selectedCategory === cat
                ? 'bg-[#0EA5E9] text-white shadow-sky-glow'
                : 'bg-white text-slate-600 hover:bg-[#F8FAFC] border border-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Problem List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredProblems.map((prob) => {
            const isSelected = selectedProblem.id === prob.id;

            return (
              <div
                key={prob.id}
                onClick={() => setSelectedProblem(prob)}
                className={`p-4 rounded-3xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-white border-[#0EA5E9] shadow-soft ring-2 ring-[#38BDF8]/30 scale-[1.01]'
                    : 'bg-white border-slate-200 hover:border-sky-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0EA5E9]">
                    {prob.category}
                  </span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    prob.difficulty === 'Hard' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {prob.difficulty}
                  </span>
                </div>

                <h4 className="text-xs font-extrabold text-[#0F172A] leading-snug">{prob.title}</h4>
                
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400 font-medium">
                  <span>Acceptance: {prob.acceptanceRate}%</span>
                  <span className="text-[#0EA5E9] font-bold">{prob.companies.slice(0, 2).join(', ')}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Detail Workspace */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-sky-50 text-[#0EA5E9]">
                {selectedProblem.category}
              </span>
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                Status: {selectedProblem.status}
              </span>
            </div>

            <h3 className="text-lg font-extrabold text-[#0F172A]">{selectedProblem.title}</h3>

            <p className="text-xs text-slate-600 font-medium leading-relaxed bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200">
              "{selectedProblem.description}"
            </p>

            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-[#0369A1] space-y-1">
              <span className="font-extrabold block text-[#0EA5E9]">Solution Hint & Optimal Approach:</span>
              <p className="text-slate-600 text-[11px] leading-relaxed">{selectedProblem.solutionHint}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
