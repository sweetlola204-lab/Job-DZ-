import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { supabase, Profile } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

export type Role = 'seeker' | 'employer';
export type Language = 'en' | 'ar' | 'fr';

interface AppState {
  user: User | null;
  profile: Profile | null;
  role: Role | null;
  language: Language;
  onboardingComplete: boolean;
  loading: boolean;
  setLanguage: (lang: Language) => void;
  setRole: (role: Role) => void;
  setOnboardingComplete: (complete: boolean) => void;
  t: (key: string) => string;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const { t, i18n } = useTranslation();
  const [language, setLanguageState] = useState<Language>((i18n.language as Language) || 'en');
  const [role, setRoleState] = useState<Role | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [onboardingComplete, setOnboardingCompleteState] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for onboarding
    const onboarding = localStorage.getItem('onboarding_complete');
    if (onboarding === 'true') {
      setOnboardingCompleteState(true);
    }

    // Initial session check
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Auth listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setRoleState(null);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data) {
        setProfile(data as Profile);
        setRoleState(data.role);
      } else {
        setProfile(null);
        setRoleState(null);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    if (user) {
      await fetchProfile(user.id);
    }
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const setRole = async (newRole: Role) => {
    setRoleState(newRole);
    if (user) {
      try {
        const { error } = await supabase
          .from('profiles')
          .update({ role: newRole })
          .eq('id', user.id);
        
        if (error) throw error;
        await fetchProfile(user.id);
      } catch (error) {
        console.error('Error updating role:', error);
      }
    }
  };

  const setOnboardingComplete = (complete: boolean) => {
    setOnboardingCompleteState(complete);
    localStorage.setItem('onboarding_complete', complete ? 'true' : 'false');
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return (
    <AppContext.Provider value={{ 
      user, 
      profile,
      role, 
      language, 
      onboardingComplete,
      loading,
      setLanguage, 
      setRole, 
      setOnboardingComplete,
      t,
      signOut,
      refreshProfile
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
