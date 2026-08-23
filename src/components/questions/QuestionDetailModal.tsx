import React from 'react';
import { Question } from '../../types';
import { detectRepeatLevel } from '../../utils/repeatEngine';
import { X, ShieldCheck, Clock, ExternalLink, Code2, Layers, CheckCircle2, AlertCircle } from 'lucide-react';

interface QuestionDetailModalProps {
  question: Question | null;
  allQuestions: Question[];
  onClose: () => void;
}

export const QuestionDetailModal: React.FC<QuestionDetailModalProps> = ({ question, allQuestions, onClose }) => {
  if (!question) return null;

  const repeatInfo = detectRepeatLevel(question, allQuestions);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 lg:p-8 border border-slate-200 shadow-2xl space-y-6 relative my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold flex items-center gap-1.5 ${
              question.confidenceLevel === 'Alumni Verified Paper' 
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}>
              <ShieldCheck className="w-3.5 h-3.5" />
              {question.confidenceLevel}
            </span>

            <span className="px-2.5 py-0.5 rounded-md bg-sky-50 border border-sky-200 text-[#0EA5E9] font-extrabold text-[11px]">
              {question.companyName}
            </span>

            <span className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-slate-600 font-bold text-[11px]">
              {question.round} • {question.year}
            </span>

            <span className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${
              question.difficulty === 'Hard' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
              question.difficulty === 'Medium' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
              'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              {question.difficulty}
            </span>
          </div>

          <h2 className="text-xl font-extrabold text-[#0F172A] font-heading">{question.title}</h2>
        </div>

        {/* 4-Layer Repeat Detection Card */}
        <div className="p-4 rounded-2xl bg-sky-50/80 border border-sky-200 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#0EA5E9] uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-[#0EA5E9]" />
              {repeatInfo.repeatLevel} Detection
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-white text-[#0EA5E9] border border-sky-200 font-extrabold text-xs">
              Repeat Score: {repeatInfo.repeatScore}/100
            </span>
          </div>
          <p className="text-xs text-slate-700 font-medium leading-relaxed">
            {repeatInfo.explanation}
          </p>
        </div>

        {/* Question Text */}
        <div className="space-y-1.5">
          <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider">Question Prompt</h4>
          <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 text-xs font-mono text-[#0F172A] leading-relaxed">
            {question.questionText}
          </div>
        </div>

        {/* Historical Appearances Timeline & Source */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <span className="text-slate-400 font-extrabold uppercase text-[10px] flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#0EA5E9]" />
              Historical Appearances
            </span>
            <p className="font-extrabold text-[#0F172A]">
              Asked in {question.askedYears?.join(', ') || question.year} ({question.askedCount || 1} time{question.askedCount > 1 ? 's' : ''})
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
            <span className="text-slate-400 font-extrabold uppercase text-[10px] flex items-center gap-1">
              <ExternalLink className="w-3.5 h-3.5 text-[#0EA5E9]" />
              Verified Source
            </span>
            <a
              href={question.sourceUrl || '#'}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#0EA5E9] hover:underline block truncate"
            >
              {question.source || 'Alumni Placement Report Archive'}
            </a>
          </div>
        </div>

        {/* Solution Snippet / Explanation */}
        {question.solutionSnippet && (
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-[#0EA5E9]" />
              Solution Architecture
            </h4>
            <pre className="p-4 rounded-2xl bg-[#0F172A] text-slate-200 text-xs font-mono overflow-x-auto leading-relaxed border border-slate-800">
              <code>{question.solutionSnippet}</code>
            </pre>
          </div>
        )}

        {/* Practice Variations */}
        {question.practiceVariations && question.practiceVariations.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-extrabold text-[#0F172A] block">Practice Variations & Related Patterns:</span>
            <ul className="space-y-1 text-xs text-slate-600 font-medium">
              {question.practiceVariations.map((v, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" />
                  <span>{v}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium italic">
          <span>Based on available PrepMatrix historical records.</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs"
          >
            Close Question
          </button>
        </div>

      </div>
    </div>
  );
};
