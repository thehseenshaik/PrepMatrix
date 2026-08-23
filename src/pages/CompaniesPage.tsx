import React, { useState } from 'react';
import { Company, Phase1Route } from '../types';
import { mockCompanies } from '../data/prepMatrixData';
import { Building2, Search, ArrowUpRight, Sparkles, Filter, CheckCircle2, Layers } from 'lucide-react';

interface CompaniesPageProps {
  onSelectCompany: (slug: string) => void;
  onNavigate: (route: Phase1Route) => void;
}

export const CompaniesPage: React.FC<CompaniesPageProps> = ({ onSelectCompany, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTier, setSelectedTier] = useState<string>('All');

  const filteredCompanies = mockCompanies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          company.industry.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          company.locations.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = selectedTier === 'All' || company.tier === selectedTier;
    return matchesSearch && matchesTier;
  });

  const getLogoBadge = (company: Company) => {
    const colorMap: Record<string, string> = {
      atlassian: 'bg-[#0EA5E9] text-white',
      google: 'bg-[#4285F4] text-white',
      'goldman-sachs': 'bg-[#2563EB] text-white',
      amazon: 'bg-[#D97706] text-white',
      tcs: 'bg-[#059669] text-white'
    };

    const logoColor = colorMap[company.slug] || 'bg-slate-900 text-white';

    return (
      <div className={`w-12 h-12 rounded-2xl ${logoColor} flex items-center justify-center font-black text-lg shadow-2xs font-heading shrink-0`}>
        {company.logo}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Directory Hero Card */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft relative overflow-hidden">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-xs font-extrabold text-[#0EA5E9]">
            <Building2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
            <span>Target Company Preparation Vault Directory</span>
          </div>

          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0F172A] font-heading tracking-tight">
            Target Company Preparation Vaults
          </h1>

          <p className="text-xs lg:text-sm text-slate-500 font-medium leading-relaxed">
            Select a target company to inspect alumni-verified placement questions, repeated pattern frequencies, AI predictions, and custom preparation tracks.
          </p>
        </div>

        {/* Directory Stats Counter */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-6 text-xs font-extrabold">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[#0F172A]">{mockCompanies.length} Active Vaults</span>
          </div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0EA5E9]" />
            <span className="text-slate-500">331+ Alumni Verified Questions</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
            <span className="text-slate-500">82 Pattern Clusters</span>
          </div>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search company by name, industry, tech stack..."
            className="w-full pl-10 pr-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#0EA5E9]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {['All', 'Tier 1 (Product / FinTech)', 'GCC & Enterprise'].map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedTier(tier)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                selectedTier === tier
                  ? 'bg-[#0EA5E9] text-white shadow-sky-glow'
                  : 'bg-[#F8FAFC] border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Company Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCompanies.map((company) => (
          <div
            key={company.id}
            onClick={() => onSelectCompany(company.slug)}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft hover:border-sky-300 hover:shadow-sky-glow/20 transition-all cursor-pointer group flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Header Row */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getLogoBadge(company)}
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#0EA5E9] transition-colors font-heading">
                      {company.name}
                    </h3>
                    <span className="text-[11px] font-extrabold text-[#0EA5E9]">
                      {company.packageRange}
                    </span>
                  </div>
                </div>

                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border ${
                  company.hiringStatus === 'Drives Open' 
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                    : 'bg-slate-100 text-slate-600 border-slate-200'
                }`}>
                  {company.hiringStatus}
                </span>
              </div>

              {/* Summary Description */}
              <p className="text-xs text-slate-500 font-medium line-clamp-3 leading-relaxed">
                {company.description || company.overviewSummary}
              </p>
            </div>

            {/* Footer Metadata & Action */}
            <div className="space-y-4 pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                <span>{company.locations}</span>
                <span className="text-[#0EA5E9]">{company.questionCount} Questions</span>
              </div>

              <button className="w-full py-2.5 rounded-xl bg-[#F8FAFC] group-hover:bg-[#0EA5E9] border border-slate-200 group-hover:border-[#0EA5E9] text-xs font-extrabold text-[#0F172A] group-hover:text-white transition-all flex items-center justify-center gap-1.5">
                <span>Enter Company Hub</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
