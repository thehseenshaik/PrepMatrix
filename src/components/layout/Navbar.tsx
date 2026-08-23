import React, { useState } from 'react';
import { 
  Zap, 
  Building2, 
  Code2, 
  Sparkles, 
  User, 
  Menu, 
  X, 
  ChevronRight,
  ArrowRight,
  LogOut,
  GraduationCap
} from 'lucide-react';
import { Phase1Route } from '../../types';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  currentRoute: string;
  onNavigate: (route: Phase1Route) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const { userProfile, signOutUser } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; route: Phase1Route; icon: React.ElementType }[] = [
    { label: 'Home', route: '/', icon: Zap },
    { label: 'Companies', route: '/companies', icon: Building2 },
    { label: 'Practice', route: '/practice', icon: Code2 },
    { label: 'Predictions', route: '/predictions', icon: Sparkles },
    { label: 'My Prep', route: '/my-prep', icon: User },
  ];

  const handleNav = (route: Phase1Route) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    await signOutUser();
    onNavigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-[#0EA5E9] to-[#38BDF8] text-white flex items-center justify-center font-extrabold text-lg shadow-sky-glow group-hover:scale-105 transition-transform">
            ⚡
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold text-[#0F172A] tracking-tight font-heading">PrepMatrix</span>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-sky-100 text-[#0EA5E9]">PRO</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">Prepare. Practice. Placement.</p>
          </div>
        </div>

        {/* Desktop Compact Product Navigation */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.route || (item.route !== '/' && currentRoute.startsWith(item.route));

            return (
              <button
                key={item.route}
                onClick={() => handleNav(item.route)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-sky-50 text-[#0EA5E9] border border-sky-200'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-[#0EA5E9]' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Account State & Actions */}
        <div className="hidden md:flex items-center gap-3">
          {userProfile ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNav('/profile')}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 text-xs font-extrabold text-[#0F172A] transition-all"
              >
                <img
                  src={userProfile.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                  alt={userProfile.displayName}
                  className="w-7 h-7 rounded-xl object-cover"
                />
                <span className="truncate max-w-[120px]">{userProfile.displayName}</span>
              </button>

              <button
                onClick={handleLogout}
                className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                title="Logout Account"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleNav('/auth/sign-in')}
                className="text-xs font-extrabold text-slate-600 hover:text-[#0F172A] px-3 py-1.5"
              >
                Sign In
              </button>
              <button
                onClick={() => handleNav('/auth/sign-up')}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] text-white text-xs font-extrabold shadow-sky-glow hover:shadow-sky-pill transition-all flex items-center gap-1.5"
              >
                <span>Start Preparing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 p-4 space-y-2 animate-in fade-in duration-150">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentRoute === item.route;

            return (
              <button
                key={item.route}
                onClick={() => handleNav(item.route)}
                className={`w-full text-left p-3 rounded-xl text-xs font-extrabold flex items-center justify-between ${
                  isActive ? 'bg-sky-50 text-[#0EA5E9]' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-[#0EA5E9]" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            );
          })}

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {userProfile ? (
              <>
                <button
                  onClick={() => handleNav('/profile')}
                  className="w-full text-left p-3 rounded-xl bg-sky-50 text-[#0EA5E9] font-extrabold text-xs flex items-center justify-between"
                >
                  <span>Student Profile ({userProfile.displayName})</span>
                  <ChevronRight className="w-4 h-4 text-[#0EA5E9]" />
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full text-center py-2.5 text-xs font-extrabold text-rose-600 bg-rose-50 rounded-xl border border-rose-200"
                >
                  Logout Account
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNav('/auth/sign-in')}
                  className="w-full text-center py-2 text-xs font-extrabold text-slate-700 border border-slate-200 rounded-xl"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNav('/auth/sign-up')}
                  className="w-full text-center py-2.5 text-xs font-extrabold text-white bg-[#0EA5E9] rounded-xl shadow-sky-glow"
                >
                  Start Preparing
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
