import React from 'react';
import { QuestionRound } from '../../types';
import { Search, Filter, Calendar, Layers, CheckCircle2, RotateCcw } from 'lucide-react';

interface QuestionFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedYear: string;
  onYearChange: (y: string) => void;
  selectedRound: string;
  onRoundChange: (r: string) => void;
  selectedDifficulty: string;
  onDifficultyChange: (d: string) => void;
  repeatedOnly: boolean;
  onRepeatedOnlyChange: (r: boolean) => void;
  onReset: () => void;
}

export const QuestionFilterBar: React.FC<QuestionFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedYear,
  onYearChange,
  selectedRound,
  onRoundChange,
  selectedDifficulty,
  onDifficultyChange,
  repeatedOnly,
  onRepeatedOnlyChange,
  onReset
}) => {
  const roundOptions: (QuestionRound | 'All')[] = ['All', 'Coding', 'Aptitude', 'Technical', 'SQL', 'HR', 'Communication'];
  const yearOptions = ['All', '2026', '2025', '2024'];
  const difficultyOptions = ['All', 'Easy', 'Medium', 'Hard'];

  return (
    <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft space-y-4">
      
      {/* Search Input Box */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search historical questions by topic, algorithm, concept or keyword..."
          className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#0EA5E9] placeholder:text-slate-400"
        />
      </div>

      {/* Filter Options Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-100">
        
        <div className="flex flex-wrap items-center gap-2">
          {/* Round Filter */}
          <div className="flex items-center gap-1">
            <span className="text-[11px] font-extrabold text-slate-400 uppercase mr-1">Round:</span>
            {roundOptions.map((r) => (
              <button
                key={r}
                onClick={() => onRoundChange(r)}
                className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-all ${
                  selectedRound === r
                    ? 'bg-sky-50 text-[#0EA5E9] border border-sky-200'
                    : 'bg-[#F8FAFC] text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Year Select */}
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            className="px-3 py-1 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-extrabold text-[#0F172A] focus:outline-none focus:border-[#0EA5E9]"
          >
            <option value="All">All Years</option>
            {yearOptions.filter(y => y !== 'All').map(y => (
              <option key={y} value={y}>{y} Drives</option>
            ))}
          </select>

          {/* Difficulty Select */}
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            className="px-3 py-1 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-extrabold text-[#0F172A] focus:outline-none focus:border-[#0EA5E9]"
          >
            <option value="All">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          {/* Repeated Only Checkbox */}
          <button
            type="button"
            onClick={() => onRepeatedOnlyChange(!repeatedOnly)}
            className={`px-3 py-1 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 border ${
              repeatedOnly
                ? 'bg-sky-100 text-[#0EA5E9] border-[#0EA5E9]'
                : 'bg-[#F8FAFC] text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-[#0EA5E9]" />
            <span>Repeated 2+ Times</span>
          </button>
        </div>

        {/* Reset Filter Button */}
        <button
          onClick={onReset}
          className="text-xs font-extrabold text-slate-400 hover:text-slate-600 flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>

      </div>

    </div>
  );
};
