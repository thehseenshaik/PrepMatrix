import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Phase1Route } from '../types';
import { ArrowRight, CheckCircle2, Building2, GraduationCap, Sparkles, Target, Layers } from 'lucide-react';

interface OnboardingPageProps {
  onNavigate: (route: Phase1Route) => void;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ onNavigate }) => {
  const { userProfile, updateOnboardingStep1, updateOnboardingStep2 } = useAuth();
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 1 State: About You
  const [educationLevel, setEducationLevel] = useState(userProfile?.educationLevel || 'B.Tech');
  const [branch, setBranch] = useState(userProfile?.branch || 'Computer Science');
  const [graduationYear, setGraduationYear] = useState(userProfile?.graduationYear || '2026');

  // Step 2 State: Your Goal
  const [preferredRole, setPreferredRole] = useState(userProfile?.preferredRole || 'Software Engineer / SDE-1');
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(
    userProfile?.preferredCompanies || ['Atlassian', 'Google']
  );

  const degreeOptions = ['B.Tech', 'M.Tech', 'Dual Degree (B.Tech + M.Tech)', 'BCA / MCA', 'B.Sc Computer Science'];
  const branchOptions = ['Computer Science & Eng', 'Information Technology (IT)', 'AI & Data Science', 'Electronics & Comm (ECE)', 'Mathematics & Computing'];
  const yearOptions = ['2025 Drive', '2026 Drive', '2027 Drive', '2028 Drive'];

  const roleOptions = [
    'Software Engineer / SDE-1',
    'Backend System Architect',
    'Quant & FinTech Analyst',
    'Frontend Craftsmanship Engineer',
    'Data Platform Engineer'
  ];

  const companyOptions = ['Atlassian', 'Google', 'Goldman Sachs', 'Amazon', 'Microsoft', 'Uber'];

  const toggleCompany = (comp: string) => {
    if (selectedCompanies.includes(comp)) {
      setSelectedCompanies(selectedCompanies.filter(c => c !== comp));
    } else {
      setSelectedCompanies([...selectedCompanies, comp]);
    }
  };

  const handleNextStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateOnboardingStep1(educationLevel, branch, graduationYear);
    setCurrentStep(2);
  };

  const handleFinishStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateOnboardingStep2(preferredRole, selectedCompanies);
    onNavigate('/my-prep');
  };

  const handleSkip = async () => {
    if (currentStep === 1) {
      await updateOnboardingStep1('B.Tech', 'Computer Science', '2026');
      setCurrentStep(2);
    } else {
      await updateOnboardingStep2('Software Engineer / SDE-1', ['Atlassian', 'Google']);
      onNavigate('/my-prep');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-10 animate-in fade-in duration-200">
      
      {/* Step Progress Header */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft space-y-6">
        
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 text-[#0EA5E9] border border-sky-200 font-extrabold flex items-center justify-center text-lg">
              ⚡
            </div>
            <div>
              <span className="text-[10px] font-extrabold text-[#0EA5E9] uppercase tracking-wider">
                Student Setup • Step 0{currentStep} of 02
              </span>
              <h2 className="text-xl font-extrabold text-[#0F172A] font-heading">
                {currentStep === 1 ? 'Step 1 — About You' : 'Step 2 — Your Goal'}
              </h2>
            </div>
          </div>

          <button 
            onClick={handleSkip}
            className="text-xs font-extrabold text-slate-400 hover:text-slate-600 underline"
          >
            Skip for now
          </button>
        </div>

        {/* STEP 1: ABOUT YOU */}
        {currentStep === 1 && (
          <form onSubmit={handleNextStep1} className="space-y-5 animate-in fade-in duration-150">
            
            {/* Education / Degree */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#0EA5E9]" />
                <span>Education / Degree Program</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {degreeOptions.map((deg) => (
                  <button
                    type="button"
                    key={deg}
                    onClick={() => setEducationLevel(deg)}
                    className={`p-3 rounded-xl text-xs font-extrabold text-left border transition-all ${
                      educationLevel === deg
                        ? 'bg-sky-50 border-[#0EA5E9] text-[#0EA5E9] shadow-2xs'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {deg}
                  </button>
                ))}
              </div>
            </div>

            {/* Branch */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-[#0F172A]">Engineering Branch / Specialization</label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                className="w-full p-3 bg-[#F8FAFC] border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:border-[#0EA5E9]"
              >
                {branchOptions.map(b => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Graduation Year */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-[#0F172A]">Target Graduation Year</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {yearOptions.map((yr) => (
                  <button
                    type="button"
                    key={yr}
                    onClick={() => setGraduationYear(yr.split(' ')[0])}
                    className={`p-2.5 rounded-xl text-xs font-extrabold text-center border transition-all ${
                      graduationYear === yr.split(' ')[0]
                        ? 'bg-sky-50 border-[#0EA5E9] text-[#0EA5E9]'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                    }`}
                  >
                    {yr}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold shadow-sky-glow transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Continue to Step 2</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: YOUR GOAL */}
        {currentStep === 2 && (
          <form onSubmit={handleFinishStep2} className="space-y-5 animate-in fade-in duration-150">
            
            {/* Preferred Role */}
            <div className="space-y-1.5">
              <label className="text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#0EA5E9]" />
                <span>Preferred Target Role</span>
              </label>
              <div className="space-y-2">
                {roleOptions.map((role) => (
                  <button
                    type="button"
                    key={role}
                    onClick={() => setPreferredRole(role)}
                    className={`w-full p-3 rounded-xl text-xs font-extrabold text-left border transition-all flex items-center justify-between ${
                      preferredRole === role
                        ? 'bg-sky-50 border-[#0EA5E9] text-[#0EA5E9] shadow-2xs'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{role}</span>
                    {preferredRole === role && <CheckCircle2 className="w-4 h-4 text-[#0EA5E9]" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Companies (Optional) */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold text-[#0F172A]">Target Companies (Optional)</label>
                <span className="text-[10px] text-slate-400 font-bold">Select multiple</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {companyOptions.map((comp) => {
                  const isSelected = selectedCompanies.includes(comp);

                  return (
                    <button
                      type="button"
                      key={comp}
                      onClick={() => toggleCompany(comp)}
                      className={`p-2.5 rounded-xl text-xs font-extrabold text-center border transition-all ${
                        isSelected
                          ? 'bg-sky-100 border-[#0EA5E9] text-[#0EA5E9]'
                          : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                      }`}
                    >
                      {comp}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold shadow-sky-glow transition-all flex items-center justify-center gap-2 mt-4"
            >
              <span>Complete Setup & Launch Dashboard</span>
              <Sparkles className="w-4 h-4" />
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
