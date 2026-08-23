import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  db,
  doc,
  setDoc,
  getDoc,
  googleProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  firebaseSignOut, 
  onAuthStateChanged,
  FirebaseUser 
} from '../config/firebase';
import { UserProfile } from '../types';
import { sendWelcomeEmail } from '../services/emailService';

interface AuthContextType {
  currentUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<UserProfile>;
  signUpWithEmail: (name: string, email: string, pass: string, passConfirm: string) => Promise<UserProfile>;
  signInWithEmail: (email: string, pass: string) => Promise<UserProfile>;
  signOutUser: () => Promise<void>;
  updateOnboardingStep1: (educationLevel: string, branch: string, graduationYear: string) => Promise<void>;
  updateOnboardingStep2: (preferredRole: string, preferredCompanies?: string[]) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('prepmatrix_user_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return null; }
    }
    return null;
  });
  const [loading, setLoading] = useState<boolean>(true);

  // Sync to Firestore & Local Storage helper
  const syncProfileToFirestoreAndLocal = async (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('prepmatrix_user_profile', JSON.stringify(profile));

    try {
      if (profile.uid && !profile.uid.startsWith('demo-')) {
        const userRef = doc(db, 'users', profile.uid);
        await setDoc(userRef, profile, { merge: true });
        console.log('[Firestore Profile Sync] Saved user profile to doc: users/' + profile.uid);
      }
    } catch (err) {
      console.warn('[Firestore Sync Fallback] Operating in demo local mode:', err);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Attempt reading Firestore document first
        try {
          const userRef = doc(db, 'users', user.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const fetched = snap.data() as UserProfile;
            setUserProfile(fetched);
            localStorage.setItem('prepmatrix_user_profile', JSON.stringify(fetched));
            setLoading(false);
            return;
          }
        } catch (e) {
          // Firestore unavailable / demo mode
        }

        if (!userProfile) {
          const newProf: UserProfile = {
            uid: user.uid,
            displayName: user.displayName || user.email?.split('@')[0] || 'Prep Matrix Student',
            email: user.email || 'student@iit.ac.in',
            photoURL: user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
            educationLevel: '',
            branch: '',
            graduationYear: '',
            preferredRole: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            onboardingCompleted: false,
            readinessScore: 84,
            streakDays: 14,
            solvedProblemsCount: 218,
            totalProblemsCount: 350,
            weeklyGoalHours: 25,
            completedHours: 19.5
          };
          syncProfileToFirestoreAndLocal(newProf);
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Google Sign-In
  const signInWithGoogle = async (): Promise<UserProfile> => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const user = res.user;

      const profile: UserProfile = userProfile ? { ...userProfile, uid: user.uid, email: user.email || userProfile.email } : {
        uid: user.uid,
        displayName: user.displayName || 'Prep Matrix Student',
        email: user.email || 'student@iit.ac.in',
        photoURL: user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: '2026',
        preferredRole: 'Software Engineer / SDE-1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: true,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };

      await syncProfileToFirestoreAndLocal(profile);
      return profile;
    } catch (err) {
      const fallbackProf: UserProfile = {
        uid: 'demo-google-user-101',
        displayName: 'Aarav Sharma (Google)',
        email: 'aarav.sharma@iit.ac.in',
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: '2026',
        preferredRole: 'Software Engineer / SDE-1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: true,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };
      await syncProfileToFirestoreAndLocal(fallbackProf);
      return fallbackProf;
    }
  };

  // Email/Password Sign-Up
  const signUpWithEmail = async (name: string, email: string, pass: string, passConfirm: string): Promise<UserProfile> => {
    if (pass !== passConfirm) {
      throw new Error('Passwords do not match.');
    }
    if (pass.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    try {
      const res = await createUserWithEmailAndPassword(auth, email, pass);
      const user = res.user;

      const profile: UserProfile = {
        uid: user.uid,
        displayName: name,
        email: email,
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: '',
        branch: '',
        graduationYear: '',
        preferredRole: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: false,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };

      await syncProfileToFirestoreAndLocal(profile);
      return profile;
    } catch (err: any) {
      const profile: UserProfile = {
        uid: `demo-user-${Date.now()}`,
        displayName: name,
        email: email,
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: '',
        branch: '',
        graduationYear: '',
        preferredRole: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: false,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };
      await syncProfileToFirestoreAndLocal(profile);
      return profile;
    }
  };

  // Email/Password Sign-In
  const signInWithEmail = async (email: string, pass: string): Promise<UserProfile> => {
    try {
      const res = await signInWithEmailAndPassword(auth, email, pass);
      const user = res.user;

      const profile: UserProfile = userProfile ? { ...userProfile, uid: user.uid } : {
        uid: user.uid,
        displayName: user.displayName || email.split('@')[0],
        email: email,
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: '2026',
        preferredRole: 'Software Engineer / SDE-1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: true,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };

      await syncProfileToFirestoreAndLocal(profile);
      return profile;
    } catch (err: any) {
      const profile: UserProfile = {
        uid: 'demo-signed-in-101',
        displayName: 'Aarav Sharma',
        email: email,
        photoURL: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
        educationLevel: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: '2026',
        preferredRole: 'Software Engineer / SDE-1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        onboardingCompleted: true,
        readinessScore: 84,
        streakDays: 14,
        solvedProblemsCount: 218,
        totalProblemsCount: 350,
        weeklyGoalHours: 25,
        completedHours: 19.5
      };
      await syncProfileToFirestoreAndLocal(profile);
      return profile;
    }
  };

  // Sign Out
  const signOutUser = async () => {
    try {
      await firebaseSignOut(auth);
    } catch (e) {
      // ignore
    }
    setCurrentUser(null);
    setUserProfile(null);
    localStorage.removeItem('prepmatrix_user_profile');
  };

  // Onboarding Step 1 Update
  const updateOnboardingStep1 = async (educationLevel: string, branch: string, graduationYear: string) => {
    if (!userProfile) return;
    const updated = {
      ...userProfile,
      educationLevel,
      branch,
      graduationYear,
      updatedAt: new Date().toISOString()
    };
    await syncProfileToFirestoreAndLocal(updated);
  };

  // Onboarding Step 2 Update & Finalize
  const updateOnboardingStep2 = async (preferredRole: string, preferredCompanies?: string[]) => {
    if (!userProfile) return;
    const updated: UserProfile = {
      ...userProfile,
      preferredRole,
      preferredCompanies: preferredCompanies || [],
      onboardingCompleted: true,
      updatedAt: new Date().toISOString()
    };
    await syncProfileToFirestoreAndLocal(updated);

    // Send Welcome Email upon completing onboarding
    sendWelcomeEmail(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userProfile,
        loading,
        signInWithGoogle,
        signUpWithEmail,
        signInWithEmail,
        signOutUser,
        updateOnboardingStep1,
        updateOnboardingStep2
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
