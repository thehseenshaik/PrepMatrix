import React, { useState, useEffect } from 'react';
import { Phase1Route, UserProfile } from './types';
import { mockUserProfile } from './data/prepMatrixData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { LandingPage } from './pages/LandingPage';
import { AuthPages } from './pages/AuthPages';
import { OnboardingPage } from './pages/OnboardingPage';
import { ProfilePage } from './pages/ProfilePage';
import { CompaniesPage } from './pages/CompaniesPage';
import { CompanyDetailPage } from './pages/CompanyDetailPage';
import { PracticePage } from './pages/PracticePage';
import { PredictionsPage } from './pages/PredictionsPage';
import { MyPrepPage } from './pages/MyPrepPage';
import { LoadingState } from './components/ui/LoadingState';

function MainApp() {
  const { userProfile, loading } = useAuth();
  const [currentRoute, setCurrentRoute] = useState<string>('/');
  const [selectedCompanySlug, setSelectedCompanySlug] = useState<string | null>(null);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);

  // Protected Route Validation & Redirection Enforcement
  useEffect(() => {
    if (loading) return;

    const protectedRoutes = ['/my-prep', '/onboarding', '/profile'];
    const authRoutes = ['/auth/sign-in', '/auth/sign-up'];

    // 1. Unauthenticated users attempting to access protected routes -> redirect to Sign-In
    if (!userProfile && protectedRoutes.includes(currentRoute)) {
      setCurrentRoute('/auth/sign-in');
      return;
    }

    // 2. Authenticated users with incomplete onboarding attempting to navigate -> redirect to Onboarding
    if (userProfile && !userProfile.onboardingCompleted && currentRoute !== '/onboarding') {
      setCurrentRoute('/onboarding');
      return;
    }

    // 3. Authenticated users attempting to visit Sign-In or Sign-Up -> redirect to /my-prep
    if (userProfile && authRoutes.includes(currentRoute)) {
      setCurrentRoute('/my-prep');
      return;
    }
  }, [userProfile, currentRoute, loading]);

  const handleNavigate = (route: Phase1Route) => {
    setIsNavigating(true);
    setCurrentRoute(route);
    setSelectedCompanySlug(null);

    setTimeout(() => {
      setIsNavigating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  const handleSelectCompany = (slug: string) => {
    setIsNavigating(true);
    setSelectedCompanySlug(slug);
    setCurrentRoute(`/companies/${slug}`);

    setTimeout(() => {
      setIsNavigating(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <LoadingState label="Authenticating PrepMatrix Identity..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] selection:bg-sky-100 selection:text-sky-600">
      
      {/* Global Navbar */}
      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {isNavigating ? (
          <LoadingState label="Loading PrepMatrix Workspace..." />
        ) : (
          <>
            {/* Route 1: Landing Page */}
            {currentRoute === '/' && (
              <LandingPage onNavigate={handleNavigate} />
            )}

            {/* Route 2: Auth Sign In */}
            {currentRoute === '/auth/sign-in' && (
              <AuthPages mode="sign-in" onNavigate={handleNavigate} />
            )}

            {/* Route 3: Auth Sign Up */}
            {currentRoute === '/auth/sign-up' && (
              <AuthPages mode="sign-up" onNavigate={handleNavigate} />
            )}

            {/* Route 4: Streamlined 2-Step Onboarding */}
            {currentRoute === '/onboarding' && (
              <OnboardingPage onNavigate={handleNavigate} />
            )}

            {/* Route 5: Student Profile */}
            {currentRoute === '/profile' && (
              <ProfilePage onNavigate={handleNavigate} />
            )}

            {/* Route 6: Target Companies Directory */}
            {currentRoute === '/companies' && (
              <CompaniesPage onSelectCompany={handleSelectCompany} onNavigate={handleNavigate} />
            )}

            {/* Route 7: Nested Company Hub (/companies/:companySlug) */}
            {currentRoute.startsWith('/companies/') && selectedCompanySlug && (
              <CompanyDetailPage 
                companySlug={selectedCompanySlug} 
                onBack={() => handleNavigate('/companies')} 
              />
            )}

            {/* Route 8: Practice Arena */}
            {currentRoute === '/practice' && (
              <PracticePage onNavigate={handleNavigate} />
            )}

            {/* Route 9: Expected AI Predictions */}
            {currentRoute === '/predictions' && (
              <PredictionsPage onNavigate={handleNavigate} />
            )}

            {/* Route 10: My Prep Hub / Personal Matrix */}
            {currentRoute === '/my-prep' && (
              <MyPrepPage user={userProfile || mockUserProfile} onNavigate={handleNavigate} />
            )}
          </>
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}

export default App;
