import React, { useState } from 'react';
import { mockExpectedPredictions, mockRepeatedPatterns } from '../data/prepMatrixData';
import { Phase1Route, ExpectedPrediction } from '../types';
import { EvidenceCard } from '../components/predictions/EvidenceCard';
import { Sparkles, Layers, ShieldCheck, HelpCircle, Brain, Filter, CheckCircle2 } from 'lucide-react';

interface PredictionsPageProps {
  onNavigate: (route: Phase1Route) => void;
}

export const PredictionsPage: React.FC<PredictionsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCompanyFilter, setSelectedCompanyFilter] = useState<string>('All');

  const categories = [
    'All',
    'Highly Repeated',
    'Repeated Patterns',
    'High-Priority Topics',
    'AI-Generated Practice Variations'
  ];

  const filteredPredictions = mockExpectedPredictions.filter((pred) => {
    const matchesCategory = selectedCategory === 'All' || pred.categoryType === selectedCategory;
    const matchesCompany = selectedCompanyFilter === 'All' || pred.companySlug === selectedCompanyFilter;
    return matchesCategory && matchesCompany;
  });

  const handlePracticeClick = (pred: ExpectedPrediction) => {
    onNavigate('/practice');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header Banner */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-extrabold text-[#0EA5E9]">
            <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
            <span>Evidence-Based Pattern Intelligence Engine</span>
          </div>

          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0F172A] font-heading tracking-tight">
            AI Expected Questions & Pattern Intelligence
          </h1>

          <p className="text-xs lg:text-sm text-slate-500 font-medium leading-relaxed">
            Every prediction is grounded strictly in stored alumni placement records, historical drive frequencies, and 4-layer repeat intelligence. No arbitrary probabilities or false precision.
          </p>
        </div>

        {/* Engine Pipeline Indicator */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs font-extrabold text-slate-500">
          <span className="text-[#0F172A]">Intelligence Pipeline:</span>
          <span className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-slate-200">Historical Questions</span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-slate-200">4-Layer Repeat Detection</span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-md bg-[#F8FAFC] border border-slate-200">Prediction Strength (0–100)</span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-md bg-sky-50 text-[#0EA5E9] border border-sky-200">Evidence Cards</span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto scrollbar-none w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-[#0EA5E9] text-white shadow-sky-glow'
                  : 'bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Company Dropdown Filter */}
        <select
          value={selectedCompanyFilter}
          onChange={(e) => setSelectedCompanyFilter(e.target.value)}
          className="px-3.5 py-2 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-extrabold text-[#0F172A] focus:outline-none focus:border-[#0EA5E9] w-full md:w-auto"
        >
          <option value="All">All Target Companies</option>
          <option value="atlassian">Atlassian</option>
          <option value="google">Google</option>
          <option value="goldman-sachs">Goldman Sachs</option>
          <option value="amazon">Amazon</option>
          <option value="tcs">TCS</option>
        </select>

      </div>

      {/* Evidence Cards List */}
      <div className="space-y-6">
        {filteredPredictions.map((pred) => (
          <EvidenceCard
            key={pred.id}
            prediction={pred}
            onPracticeClick={handlePracticeClick}
          />
        ))}
      </div>

      {/* Footer Data Transparency Notice */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs text-slate-500 font-medium text-center shadow-soft">
        <p>
          <span className="font-extrabold text-[#0F172A]">Data Transparency Baseline:</span> All pattern predictions and strength scores are derived directly from verified alumni paper archives. AI practice variations are explicitly marked and never presented as official interview questions.
        </p>
      </div>

    </div>
  );
};
