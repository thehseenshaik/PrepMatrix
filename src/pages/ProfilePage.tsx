import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Phase1Route } from '../types';
import { 
  User, 
  Mail, 
  GraduationCap, 
  Building2, 
  Target, 
  LogOut, 
  ShieldCheck, 
  Calendar,
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface ProfilePageProps {
  onNavigate: (route: Phase1Route) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { userProfile, signOutUser } = useAuth();

  const handleLogout = async () => {
    await signOutUser();
    onNavigate('/');
  };

  if (!userProfile) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in duration-200">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 lg:p-8 border border-slate-200 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <img
            src={userProfile.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
            alt={userProfile.displayName}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-sky-200 shadow-2xs"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-[#0F172A] font-heading">{userProfile.displayName}</h1>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Verified Student
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#0EA5E9]" /> {userProfile.email}
            </p>
            <p className="text-[11px] text-slate-400 font-mono">UID: {userProfile.uid.slice(0, 16)}...</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-extrabold text-xs border border-rose-200 transition-all flex items-center gap-2 shrink-0"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Account</span>
        </button>
      </div>

      {/* Profile Academic & Goal Fields Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Academic Profile */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
          <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2 border-b border-slate-100 pb-3">
            <GraduationCap className="w-4 h-4 text-[#0EA5E9]" />
            Academic Identity
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-400 font-bold">Degree Level</span>
              <span className="font-extrabold text-[#0F172A]">{userProfile.educationLevel || 'B.Tech'}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-400 font-bold">Branch</span>
              <span className="font-extrabold text-[#0F172A]">{userProfile.branch || 'Computer Science'}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-400 font-bold">Graduation Batch</span>
              <span className="font-extrabold text-[#0EA5E9]">{userProfile.graduationYear || '2026'} Drive</span>
            </div>
          </div>
        </div>

        {/* Target Track & Goals */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-soft space-y-4">
          <h3 className="text-sm font-extrabold text-[#0F172A] flex items-center gap-2 border-b border-slate-100 pb-3">
            <Target className="w-4 h-4 text-[#0EA5E9]" />
            Target Role & Track
          </h3>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <span className="text-slate-400 font-bold">Preferred Role</span>
              <div className="p-2.5 rounded-xl bg-sky-50 text-[#0EA5E9] font-extrabold border border-sky-200">
                {userProfile.preferredRole || 'Software Engineer / SDE-1'}
              </div>
            </div>

            {userProfile.preferredCompanies && userProfile.preferredCompanies.length > 0 && (
              <div className="space-y-1 pt-1">
                <span className="text-slate-400 font-bold">Target Companies</span>
                <div className="flex flex-wrap gap-1.5">
                  {userProfile.preferredCompanies.map((c, i) => (
                    <span key={i} className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-slate-200 text-[#0F172A] font-extrabold text-[11px]">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Re-enter Onboarding Option */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs flex items-center justify-between shadow-soft">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#0EA5E9]" />
          <span className="font-bold text-[#0F172A]">Need to update your target role or graduation batch?</span>
        </div>
        <button
          onClick={() => onNavigate('/onboarding')}
          className="text-xs font-extrabold text-[#0EA5E9] hover:underline flex items-center gap-1"
        >
          <span>Re-run Onboarding Setup</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};
