import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Building2, 
  CheckCircle2, 
  Zap, 
  FileText, 
  Brain, 
  Target, 
  Layers, 
  ChevronRight,
  TrendingUp,
  Cpu,
  Clock,
  ShieldCheck,
  Flame
} from 'lucide-react';
import { Phase1Route, Company } from '../types';
import { mockCompanies, mockRepeatedPatterns } from '../data/prepMatrixData';
import { ArchitecturalBackground } from '../components/ui/ArchitecturalBackground';

interface LandingPageProps {
  onNavigate: (route: Phase1Route) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  // Visual Story active stage
  const [activeStoryStage, setActiveStoryStage] = useState<number>(1);

  const storyStages = [
    {
      step: 1,
      tag: "Raw Submissions",
      title: "Previous Questions Archive",
      icon: FileText,
      color: "text-[#0EA5E9]",
      bg: "bg-sky-50 border-sky-200",
      description: "Collection of authentic campus OA and technical interview papers from verified company alumni.",
      metric: "1,420+ Verified Papers",
      previewItems: [
        { label: "Atlassian SDE OA", detail: "Token Bucket Rate Limiter & Sliding Window" },
        { label: "Google Technical Round 1", detail: "DP on Multichild Trees & Dijkstra Shortest Path" },
        { label: "Goldman Sachs Quant Round", detail: "Probability Puzzles & DBMS Indexing Locks" }
      ]
    },
    {
      step: 2,
      tag: "Cluster Analysis",
      title: "Pattern Detection Radar",
      icon: Layers,
      color: "text-indigo-600",
      bg: "bg-indigo-50 border-indigo-200",
      description: "Algorithms group raw questions into high-yield repeated patterns asked across 80%+ of hiring drives.",
      metric: "88% Frequency Rate",
      previewItems: [
        { label: "Sliding Window + Monotonic Queue", detail: "Tested in 92% of Atlassian & Uber OA rounds" },
        { label: "Rate Limiter & Concurrency Locks", detail: "Core LLD prompt across Tier-1 SaaS drives" },
        { label: "State Compression DP", detail: "High-frequency topic in Google & Microsoft" }
      ]
    },
    {
      step: 3,
      tag: "AI Forecasting",
      title: "AI-Assisted Expected Questions",
      icon: Brain,
      color: "text-[#0EA5E9]",
      bg: "bg-sky-50 border-sky-200",
      description: "Forecasting model constructs sample prompts, key scoring criteria, and ideal model answers.",
      metric: "4 Intelligence Categories",
      previewItems: [
        { label: "Expected Prompt", detail: "Distributed Rate Limiter under 100k req/sec" },
        { label: "Pattern Insight", detail: "Appears in 85% of backend architecture rounds" },
        { label: "Key Solution Component", detail: "Atomic Redis Lua script execution" }
      ]
    },
    {
      step: 4,
      tag: "Targeted Action",
      title: "Smart Preparation Path",
      icon: Target,
      color: "text-[#0EA5E9]",
      bg: "bg-sky-50 border-sky-200",
      description: "Transform insights into a customized daily checklist and speed drills tailored to your target company.",
      metric: "84% Readiness Score",
      previewItems: [
        { label: "Daily Task 1", detail: "Solve LRU Cache implementation (25 mins)" },
        { label: "Daily Task 2", detail: "Revise Virtual Memory Paging & Locks (15 mins)" },
        { label: "Daily Task 3", detail: "Attempt 2026 AI Expected System Prompt (20 mins)" }
      ]
    }
  ];

  return (
    <div className="space-y-20 pb-16 relative">
      
      {/* ========================================================================= */}
      {/* 1. HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative rounded-3xl bg-white border border-[#E2E8F0] p-8 lg:p-14 shadow-soft overflow-hidden mt-4">
        {/* Subtle architectural blueprint background lines */}
        <ArchitecturalBackground variant="subtle-grid" />

        <div className="relative z-10 max-w-3xl space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-extrabold text-[#0EA5E9] shadow-2xs">
            <Sparkles className="w-4 h-4 text-[#0EA5E9] animate-pulse" />
            <span>Placement Intelligence Platform • Season 2026–2027</span>
          </div>

          {/* Specified Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight leading-tight font-heading">
            PREPARE FOR WHAT <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0EA5E9] to-[#2563EB]">COMES NEXT.</span>
          </h1>

          {/* Specified Supporting Statement */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-sans max-w-2xl font-medium">
            Study what companies asked before. Discover repeated patterns. Predict what matters next.
          </p>

          {/* Specified CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => onNavigate('/companies')}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white text-sm font-extrabold shadow-sky-glow hover:shadow-sky-pill transition-all flex items-center gap-2.5 group"
            >
              <span>Start Preparing</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('/companies')}
              className="px-6 py-3.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-[#0F172A] text-sm font-extrabold transition-all flex items-center gap-2"
            >
              <Building2 className="w-4 h-4 text-[#0EA5E9]" />
              <span>Explore Companies</span>
            </button>
          </div>

          {/* Key Value Prop Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-600 max-w-xl">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
              <span>Verified Alumni Papers</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-500" />
              <span>Pattern Intelligence</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />
              <span>AI Expected Questions</span>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ELEGANT 4-STAGE VISUAL STORY SECTION */}
      {/* ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0EA5E9] uppercase tracking-wider bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Brain className="w-3.5 h-3.5" />
            <span>How PrepMatrix Works</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] font-heading">
            From Raw Questions to Targeted Placement Success
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Explore how previous placement papers transform into actionable study paths.
          </p>
        </div>

        {/* 4 Interactive Flow Stage Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {storyStages.map((stage) => {
            const Icon = stage.icon;
            const isActive = activeStoryStage === stage.step;

            return (
              <button
                key={stage.step}
                onClick={() => setActiveStoryStage(stage.step)}
                className={`p-4 rounded-2xl border text-left transition-all duration-200 relative ${
                  isActive
                    ? 'bg-white border-[#0EA5E9] shadow-soft-hover ring-2 ring-[#38BDF8]/30 scale-[1.02]'
                    : 'bg-white/80 border-slate-200 hover:border-sky-200 hover:bg-white'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#0EA5E9]" />
                )}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase text-slate-400">Step 0{stage.step}</span>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#0EA5E9]' : 'text-slate-400'}`} />
                </div>
                <h3 className={`text-xs font-extrabold ${isActive ? 'text-[#0EA5E9]' : 'text-[#0F172A]'}`}>
                  {stage.title}
                </h3>
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep-Dive Card */}
        {(() => {
          const currentStage = storyStages.find(s => s.step === activeStoryStage)!;
          const StageIcon = currentStage.icon;

          return (
            <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 lg:p-8 shadow-soft relative overflow-hidden animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                
                {/* Left Info */}
                <div className="max-w-xl space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-sky-50 text-[#0EA5E9] border border-sky-200">
                      <StageIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {currentStage.tag}
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0F172A] mt-1">{currentStage.title}</h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {currentStage.description}
                  </p>

                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-50 text-[#0EA5E9] border border-sky-200 text-xs font-extrabold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Benchmark: {currentStage.metric}</span>
                  </div>
                </div>

                {/* Right Interactive Preview Display */}
                <div className="w-full lg:w-96 p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-3">
                  <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider block">
                    Active Step Engine Preview
                  </span>

                  <div className="space-y-2">
                    {currentStage.previewItems.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 text-xs space-y-0.5 shadow-2xs">
                        <div className="font-extrabold text-[#0F172A] flex items-center justify-between">
                          <span>{item.label}</span>
                          <span className="w-2 h-2 rounded-full bg-[#0EA5E9]" />
                        </div>
                        <p className="text-[11px] text-slate-500">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          );
        })()}
      </section>

      {/* ========================================================================= */}
      {/* 3. FEATURED COMPANY PREPARATION VAULTS */}
      {/* ========================================================================= */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-[#0F172A] font-heading">Target Company Vaults</h2>
            <p className="text-xs text-slate-500 font-medium mt-0.5">Explore verified papers, pattern frequency, and CTC benchmarks.</p>
          </div>
          <button 
            onClick={() => onNavigate('/companies')}
            className="text-xs font-extrabold text-[#0EA5E9] hover:underline flex items-center gap-1"
          >
            <span>View All Companies</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mockCompanies.slice(0, 3).map((comp) => (
            <div 
              key={comp.id}
              onClick={() => onNavigate('/companies')}
              className="bg-white rounded-3xl p-6 border border-slate-200 hover:border-sky-300 transition-all shadow-soft cursor-pointer group space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-sky-50 text-[#0EA5E9] font-extrabold flex items-center justify-center text-base border border-sky-200">
                    {comp.logo}
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">{comp.name}</h3>
                    <span className="text-xs font-bold text-[#0EA5E9]">{comp.packageRange}</span>
                  </div>
                </div>
                <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {comp.hiringStatus}
                </span>
              </div>

              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed font-medium">
                {comp.overviewSummary}
              </p>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400">{comp.recentExperiencesCount} Alumni Experiences</span>
                <span className="text-[#0EA5E9] group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                  Explore Hub <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. REPEATED PATTERN RADAR SHOWCASE */}
      {/* ========================================================================= */}
      <section className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200 mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>Pattern Radar Engine</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#0F172A] font-heading">High-Yield Placement Patterns</h2>
            <p className="text-xs text-slate-500 font-medium">Top algorithm and architecture patterns identified across Tier-1 drives.</p>
          </div>

          <button 
            onClick={() => onNavigate('/predictions')}
            className="px-4 py-2 rounded-xl bg-sky-50 text-[#0EA5E9] hover:bg-[#0EA5E9] hover:text-white font-extrabold text-xs transition-all border border-sky-200"
          >
            Inspect All Patterns
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockRepeatedPatterns.map((pat) => (
            <div key={pat.id} className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                  {pat.category}
                </span>
                <span className="text-xs font-black text-[#0EA5E9]">{pat.frequencyPercentage}% Frequency</span>
              </div>

              <h4 className="text-xs font-extrabold text-[#0F172A]">{pat.title}</h4>
              <p className="text-[11px] text-slate-500 leading-snug">{pat.description}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
