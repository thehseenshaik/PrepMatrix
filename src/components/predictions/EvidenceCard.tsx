import React from 'react';
import { ExpectedPrediction } from '../../types';
import { Sparkles, ShieldCheck, HelpCircle, ArrowRight, Layers, BarChart2, CheckCircle2 } from 'lucide-react';

interface EvidenceCardProps {
  prediction: ExpectedPrediction;
  onPracticeClick?: (prediction: ExpectedPrediction) => void;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ prediction, onPracticeClick }) => {
  const {
    title,
    companyName,
    categoryType,
    round,
    questionType,
    questionText,
    predictionStrength,
    patternBand,
    isAiGeneratedVariation,
    evidenceBreakdown,
    sampleModelAnswer,
    patternInsight,
    preparationTip
  } = prediction;

  const bandColors = {
    'High Priority': 'bg-sky-50 text-[#0EA5E9] border-sky-200',
    'Strong Pattern': 'bg-emerald-50 text-emerald-700 border-emerald-200',
    'Moderate Pattern': 'bg-[#F8FAFC] text-slate-700 border-slate-200',
    'Emerging Pattern': 'bg-slate-100 text-slate-600 border-slate-200'
  };

  return (
    <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft space-y-6 relative hover:border-sky-300 transition-all">
      
      {/* Category & Badge Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2">
          {isAiGeneratedVariation ? (
            <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 font-extrabold text-[11px] flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              AI-generated practice variation
            </span>
          ) : (
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-[#0EA5E9] font-extrabold text-[11px] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0EA5E9]" />
              {categoryType}
            </span>
          )}

          <span className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-slate-600 font-bold text-[11px]">
            {companyName} • {round}
          </span>
        </div>

        {/* Prediction Strength & Band */}
        <div className="flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full border text-[11px] font-extrabold ${bandColors[patternBand]}`}>
            {patternBand}
          </span>
          <div className="px-3 py-1 rounded-full bg-slate-900 text-white text-[11px] font-extrabold font-mono shadow-2xs">
            Prediction Strength: {predictionStrength}/100
          </div>
        </div>
      </div>

      {/* Main Title & Prompt */}
      <div className="space-y-2">
        <h3 className="text-lg font-extrabold text-[#0F172A] font-heading">{title}</h3>
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 leading-relaxed font-mono">
          {questionText}
        </div>
      </div>

      {/* Human-Readable Evidence Card 4-Question Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        
        {/* Q1: What is predicted? */}
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#0EA5E9]" />
            What is predicted?
          </div>
          <p className="text-xs font-extrabold text-[#0F172A]">
            {evidenceBreakdown?.what || `${questionType} concept for ${companyName} ${round}`}
          </p>
        </div>

        {/* Q2: How strong is the evidence? */}
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <BarChart2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
            How strong is the evidence?
          </div>
          <p className="text-xs font-extrabold text-[#0EA5E9]">
            {evidenceBreakdown?.howStrong || `${patternBand} (${predictionStrength}/100 Prediction Strength)`}
          </p>
        </div>

        {/* Q3: Why is it recommended? */}
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-[#0EA5E9]" />
            Why is it recommended?
          </div>
          <p className="text-xs font-medium text-slate-600">
            {evidenceBreakdown?.why || patternInsight}
          </p>
        </div>

        {/* Q4: What historical pattern supports it? */}
        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
          <div className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
            Supporting Historical Pattern
          </div>
          <p className="text-xs font-medium text-slate-600">
            {evidenceBreakdown?.historicalPattern || 'Observed repeatedly across past alumni interview reports.'}
          </p>
        </div>

      </div>

      {/* Sample Key Points / Answer Hint */}
      {preparationTip && (
        <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-1 text-xs">
          <span className="font-extrabold text-[#0EA5E9] block">Actionable Practice Directive:</span>
          <p className="text-slate-700 font-medium">{preparationTip}</p>
        </div>
      )}

      {/* Card Action & Context Footer */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
        <span className="text-[11px] text-slate-400 font-medium italic">
          Based on available PrepMatrix historical records.
        </span>

        {onPracticeClick && (
          <button
            onClick={() => onPracticeClick(prediction)}
            className="px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold shadow-sky-glow transition-all flex items-center justify-center gap-1.5"
          >
            <span>Practice Problem Drill</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

    </div>
  );
};
