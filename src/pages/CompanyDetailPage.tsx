import React, { useState } from 'react';
import { CompanyTab, Question, Phase1Route } from '../types';
import { mockCompanies, mockQuestions, mockRepeatedPatterns, mockExpectedPredictions } from '../data/prepMatrixData';
import { 
  ArrowLeft, 
  Building2, 
  ExternalLink, 
  Layers, 
  Sparkles, 
  CheckCircle2, 
  FileText, 
  HelpCircle, 
  Briefcase, 
  Bookmark,
  ShieldCheck
} from 'lucide-react';
import { QuestionFilterBar } from '../components/questions/QuestionFilterBar';
import { QuestionDetailModal } from '../components/questions/QuestionDetailModal';
import { EvidenceCard } from '../components/predictions/EvidenceCard';

interface CompanyDetailPageProps {
  companySlug: string;
  onBack: () => void;
}

export const CompanyDetailPage: React.FC<CompanyDetailPageProps> = ({ companySlug, onBack }) => {
  const company = mockCompanies.find(c => c.slug === companySlug) || mockCompanies[0];
  const [activeTab, setActiveTab] = useState<CompanyTab>('overview');

  // Question Filter Bar State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('All');
  const [selectedRound, setSelectedRound] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [repeatedOnly, setRepeatedOnly] = useState(false);

  // Selected Modal Question
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  const companyQuestions = mockQuestions.filter(q => q.companySlug === company.slug || company.slug === 'atlassian');
  const companyPatterns = mockRepeatedPatterns.filter(p => p.companySlug === company.slug || company.slug === 'atlassian');
  const companyPredictions = mockExpectedPredictions.filter(p => p.companySlug === company.slug || company.slug === 'atlassian');

  // Filtered Questions Calculation
  const filteredQuestions = companyQuestions.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.questionText.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesYear = selectedYear === 'All' || q.year.toString() === selectedYear;
    const matchesRound = selectedRound === 'All' || q.round === selectedRound;
    const matchesDifficulty = selectedDifficulty === 'All' || q.difficulty === selectedDifficulty;
    const matchesRepeated = !repeatedOnly || q.isRepeated;

    return matchesSearch && matchesYear && matchesRound && matchesDifficulty && matchesRepeated;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedYear('All');
    setSelectedRound('All');
    setSelectedDifficulty('All');
    setRepeatedOnly(false);
  };

  // EXACT 5 SPECIFIED TABS
  const tabs: { id: CompanyTab; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'questions', label: `Previous Questions (${companyQuestions.length})` },
    { id: 'repeated', label: `Repeated Patterns (${companyPatterns.length})` },
    { id: 'expected', label: `Expected Predictions (${companyPredictions.length})` },
    { id: 'prepare', label: 'Preparation Path' }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Top Navigation Back Button */}
      <button
        onClick={onBack}
        className="text-xs font-extrabold text-slate-500 hover:text-[#0F172A] flex items-center gap-1.5 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Target Companies Vault</span>
      </button>

      {/* Subtle Company Brand Header Banner (90% PrepMatrix Cool-White / 10% Subtle Brand Highlight) */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft relative overflow-hidden space-y-4">
        {/* Subtle Brand Accent Bar */}
        <div 
          className="absolute top-0 left-0 right-0 h-1.5" 
          style={{ backgroundColor: company.themeColor || '#0EA5E9' }}
        />

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-4">
            <div 
              className="w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl shadow-2xs font-heading shrink-0"
              style={{ backgroundColor: `${company.themeColor}15`, color: company.themeColor || '#0EA5E9' }}
            >
              {company.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl lg:text-3xl font-extrabold font-heading text-[#0F172A]">{company.name}</h1>
                <span 
                  className="text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full border"
                  style={{ backgroundColor: `${company.themeColor}10`, color: company.themeColor || '#0EA5E9', borderColor: `${company.themeColor}30` }}
                >
                  {company.industry}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-semibold">{company.locations} • {company.packageRange}</p>
            </div>
          </div>

          <a
            href={company.careersUrl}
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#0F172A] text-xs font-extrabold shadow-2xs transition-all flex items-center gap-1.5"
          >
            <span>Careers Portal</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#0EA5E9]" />
          </a>
        </div>

        <p className="text-xs lg:text-sm text-slate-600 font-medium max-w-3xl leading-relaxed">
          {company.description || company.overviewSummary}
        </p>
      </div>

      {/* Internal Navigation Tabs Bar (EXACT 5 TABS) */}
      <div className="bg-white rounded-3xl p-2 border border-slate-200 shadow-soft flex items-center gap-1 overflow-x-auto scrollbar-none">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all whitespace-nowrap ${
              activeTab === tab.id
                ? 'bg-[#0EA5E9] text-white shadow-sky-glow'
                : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
              <h3 className="text-base font-extrabold text-[#0F172A] border-b border-slate-100 pb-3">
                Hiring Drives & Elimination Rounds Breakdown
              </h3>
              <div className="space-y-4">
                {company.roundsBreakdown.map((r, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-[#0F172A]">{r.roundName}</h4>
                      <span className="text-[10px] font-extrabold text-rose-600 px-2 py-0.5 rounded bg-rose-50 border border-rose-200">
                        {r.eliminationRate}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">{r.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
              <h3 className="text-base font-extrabold text-[#0F172A] border-b border-slate-100 pb-3">
                Top Hiring Topics
              </h3>
              <div className="space-y-3 text-xs">
                {company.topTopics.map((t, i) => (
                  <div key={i} className="space-y-1">
                    <div className="flex justify-between font-extrabold text-[#0F172A]">
                      <span>{t.name}</span>
                      <span className="text-[#0EA5E9]">{t.percentage}% Frequency</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-[#0EA5E9] h-full rounded-full" style={{ width: `${t.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PREVIOUS QUESTIONS */}
      {activeTab === 'questions' && (
        <div className="space-y-6">
          <QuestionFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedYear={selectedYear}
            onYearChange={setSelectedYear}
            selectedRound={selectedRound}
            onRoundChange={setSelectedRound}
            selectedDifficulty={selectedDifficulty}
            onDifficultyChange={setSelectedDifficulty}
            repeatedOnly={repeatedOnly}
            onRepeatedOnlyChange={setRepeatedOnly}
            onReset={resetFilters}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredQuestions.map((q) => (
              <div
                key={q.id}
                onClick={() => setSelectedQuestion(q)}
                className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft hover:border-sky-300 transition-all cursor-pointer space-y-3 group"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold">
                    {q.confidenceLevel}
                  </span>
                  <span className="text-[11px] font-extrabold text-[#0EA5E9]">
                    Asked in {q.askedYears?.join(', ') || q.year}
                  </span>
                </div>

                <h4 className="text-sm font-extrabold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">
                  {q.title}
                </h4>

                <p className="text-xs text-slate-500 line-clamp-2 font-medium">
                  {q.questionText}
                </p>

                <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold pt-2 border-t border-slate-100">
                  <span>{q.round} • {q.difficulty}</span>
                  <span className="text-[#0EA5E9] font-extrabold group-hover:underline">View Breakdown →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: REPEATED PATTERNS */}
      {activeTab === 'repeated' && (
        <div className="space-y-6">
          {companyPatterns.map((pattern) => (
            <div key={pattern.id} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <span className="text-[10px] font-extrabold text-[#0EA5E9] uppercase">{pattern.category}</span>
                  <h3 className="text-base font-extrabold text-[#0F172A]">{pattern.title}</h3>
                </div>
                <div className="px-3 py-1 rounded-full bg-slate-900 text-white font-mono text-xs font-extrabold">
                  Prediction Strength: {pattern.predictionStrength}/100
                </div>
              </div>
              <p className="text-xs text-slate-600 font-medium">{pattern.description}</p>
              <div className="p-3 rounded-2xl bg-sky-50 text-xs font-extrabold text-[#0EA5E9] border border-sky-200">
                Key Takeaway: {pattern.keyTakeaway}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: EXPECTED PREDICTIONS */}
      {activeTab === 'expected' && (
        <div className="space-y-6">
          {companyPredictions.map((pred) => (
            <EvidenceCard key={pred.id} prediction={pred} />
          ))}
        </div>
      )}

      {/* TAB 5: PREPARATION PATH */}
      {activeTab === 'prepare' && (
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
          <h3 className="text-base font-extrabold text-[#0F172A] border-b border-slate-100 pb-3">
            Recommended 14-Day Preparation Blueprint for {company.name}
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
              <span className="font-extrabold text-[#0EA5E9] block">Days 1–5: Core Algorithmic Mastery</span>
              <p className="text-slate-600">Solve Sliding Window, Dynamic Programming, and Graph shortest path problems.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-1">
              <span className="font-extrabold text-[#0EA5E9] block">Days 6–10: System Design & Code Craftsmanship</span>
              <p className="text-slate-600">Practice writing modular code for Rate Limiters, LRU Caches, and thread-safe data structures.</p>
            </div>
          </div>
        </div>
      )}

      {/* Historical Question Detail Modal */}
      <QuestionDetailModal
        question={selectedQuestion}
        allQuestions={companyQuestions}
        onClose={() => setSelectedQuestion(null)}
      />

    </div>
  );
};
