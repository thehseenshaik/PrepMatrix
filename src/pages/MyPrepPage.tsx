import React from 'react';
import { 
  User, 
  Sparkles, 
  Zap, 
  Target, 
  CheckCircle2, 
  Building2, 
  Clock, 
  Flame, 
  Award, 
  ChevronRight, 
  Play,
  Brain,
  Code2,
  TrendingUp
} from 'lucide-react';
import { Phase1Route, UserProfile } from '../types';
import { mockUserProfile } from '../data/prepMatrixData';

interface MyPrepPageProps {
  user?: UserProfile;
  onNavigate: (route: Phase1Route) => void;
}

export const MyPrepPage: React.FC<MyPrepPageProps> = ({ user = mockUserProfile, onNavigate }) => {
  const userName = user.displayName || user.name || 'Aarav Sharma';

  const dailyFocusItems = [
    { id: 1, title: "Solve Daily DSA Challenge: LRU Cache Implementation", category: "Coding • Medium", time: "25 mins", target: "Atlassian / Amazon", status: "In Progress" },
    { id: 2, title: "Revise Virtual Memory, Paging & Page Replacement", category: "CS Core • OS", time: "15 mins", target: "Google / Goldman Sachs", status: "Pending" },
    { id: 3, title: "Attempt 2026 AI Expected System Design Prompt", category: "AI Expected • LLD", time: "20 mins", target: "Uber / Atlassian", status: "Pending" }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Student Profile Hero Header */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-xs font-extrabold text-[#0EA5E9]">
              <Sparkles className="w-4 h-4 text-[#0EA5E9] animate-pulse" />
              <span>Placement Season 2026–2027 Active</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] animate-ping" />
            </div>

            <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0F172A] font-heading tracking-tight">
              Welcome back, <span className="text-[#0EA5E9]">{userName}</span> 👋
            </h1>

            <p className="text-xs lg:text-sm text-slate-500 font-medium leading-relaxed">
              Your placement probability index for <span className="font-extrabold text-[#0F172A]">{user.targetCompany || 'Atlassian & Google'}</span> is at <span className="font-extrabold text-[#0EA5E9]">84%</span>. Complete today's 3 recommended focus modules to unlock Tier-1 interview readiness.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button 
                onClick={() => onNavigate('/practice')}
                className="px-5 py-2.5 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold shadow-sky-glow transition-all flex items-center gap-2"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                <span>Resume Daily Practice</span>
              </button>

              <button 
                onClick={() => onNavigate('/companies')}
                className="px-4 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-[#0F172A] text-xs font-extrabold transition-all flex items-center gap-2"
              >
                <Building2 className="w-4 h-4 text-[#0EA5E9]" />
                <span>Target Companies Vault</span>
              </button>
            </div>
          </div>

          {/* Readiness Gauge Widget */}
          <div className="w-full lg:w-72 bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 flex flex-col items-center justify-center text-center shadow-2xs">
            <div className="relative w-32 h-32 flex items-center justify-center mb-3">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path className="text-slate-200" strokeWidth="3.2" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-[#0EA5E9]" strokeDasharray="84, 100" strokeWidth="3.2" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-[#0F172A] font-heading">84<span className="text-xs font-bold text-[#0EA5E9]">%</span></span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Tier-1 Ready</span>
              </div>
            </div>

            <div className="w-full space-y-2 text-xs text-left">
              <div className="flex justify-between font-extrabold">
                <span className="text-slate-500">DSA & Algorithmic Logic</span>
                <span className="text-[#0EA5E9]">88%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                <div className="bg-[#0EA5E9] h-full rounded-full w-[88%]" />
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Grid: Daily Focus & Company Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-sky-50 text-[#0EA5E9] border border-sky-200">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-[#0F172A]">Today's Recommended Focus Engine</h3>
                  <p className="text-xs text-slate-400 font-medium">3 high-impact tasks selected for your target track</p>
                </div>
              </div>
              <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-sky-50 text-[#0EA5E9] border border-sky-200">
                1 of 3 Completed
              </span>
            </div>

            <div className="space-y-3">
              {dailyFocusItems.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onNavigate('/practice')}
                  className="p-4 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-sky-300 transition-all cursor-pointer group flex items-center justify-between shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 w-5 h-5 rounded-full border-2 border-sky-400 flex items-center justify-center">
                      {item.status === 'Completed' && <CheckCircle2 className="w-3.5 h-3.5 text-[#0EA5E9]" />}
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors">{item.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-slate-400 font-medium">
                        <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold text-[#0F172A]">{item.category}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-[#0EA5E9]" /> {item.time}</span>
                        <span className="text-[#0EA5E9] font-bold">{item.target}</span>
                      </div>
                    </div>
                  </div>

                  <button className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-[#0F172A] group-hover:bg-[#0EA5E9] group-hover:text-white group-hover:border-[#0EA5E9] transition-all">
                    Start
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Streak & Metrics */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
            <h3 className="text-base font-extrabold text-[#0F172A] flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#0EA5E9] fill-[#0EA5E9]" />
              Preparation Streak
            </h3>

            <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-center">
              <span className="text-3xl font-extrabold text-[#0EA5E9] font-heading">{user.streakDays || 14} Days</span>
              <p className="text-xs text-slate-500 font-extrabold mt-1">Active Study Streak</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs">
              <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <span className="text-lg font-extrabold text-[#0F172A]">{user.solvedProblemsCount || 218}</span>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Problems Solved</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#F8FAFC] border border-slate-200">
                <span className="text-lg font-extrabold text-[#0EA5E9]">{user.completedHours || 19.5}h</span>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Weekly Hours</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
