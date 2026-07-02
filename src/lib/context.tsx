'use client';

import React, { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import type { CitizenSubmission, UserProfile, Language, IssueCategory } from './types';
import { submissions as initialSubmissions, currentUser as defaultUser } from './data';
import { api, getAccessToken, clearAccessToken } from './api';

interface AppState {
  submissions: CitizenSubmission[];
  user: UserProfile;
  sidebarCollapsed: boolean;
  language: Language;
  selectedCategory: IssueCategory | 'all';
  selectedVillage: string | 'all';
  isLoggedIn: boolean;
}

interface AppContextType extends AppState {
  addSubmission: (submission: CitizenSubmission) => void;
  refreshSubmissions: () => Promise<void>;
  toggleSidebar: () => void;
  setLanguage: (lang: Language) => void;
  setSelectedCategory: (cat: IssueCategory | 'all') => void;
  setSelectedVillage: (village: string | 'all') => void;
  login: (email: string, role?: string) => Promise<void>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = useState<CitizenSubmission[]>(initialSubmissions);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [language, setLanguageState] = useState<Language>('english');
  const [selectedCategory, setSelectedCategory] = useState<IssueCategory | 'all'>('all');
  const [selectedVillage, setSelectedVillage] = useState<string | 'all'>('all');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Refresh submissions from server
  const refreshSubmissions = useCallback(async () => {
    try {
      const data = await api.getComplaints();
      setSubmissions(data);
    } catch (e) {
      console.warn('FastAPI backend offline, using mock complaints.', e);
    }
  }, []);

  // Fetch current profile & complaints on mount
  useEffect(() => {
    async function initApp() {
      const token = getAccessToken();
      if (token) {
        try {
          const profile = await api.getMe();
          setUser(profile);
          setIsLoggedIn(true);
        } catch (e) {
          console.warn('Session restoration failed or backend offline.', e);
          clearAccessToken();
          setIsLoggedIn(false);
        }
      }
      await refreshSubmissions();
    }
    initApp();
  }, [refreshSubmissions]);

  const addSubmission = useCallback((submission: CitizenSubmission) => {
    setSubmissions(prev => [submission, ...prev]);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const login = useCallback(async (email: string, role?: string) => {
    try {
      const authData = await api.login(email, role || 'mp');
      const profile = await api.getMe();
      setUser(profile);
      setIsLoggedIn(true);
    } catch (e) {
      console.warn('API login failed, using demo/mock mode.', e);
      // Demo fallback
      if (role) {
        setUser(prev => ({
          ...prev,
          role: role as UserProfile['role'],
        }));
      }
      setIsLoggedIn(true);
    }
  }, []);

  const logout = useCallback(() => {
    clearAccessToken();
    setIsLoggedIn(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        submissions,
        user,
        sidebarCollapsed,
        language,
        selectedCategory,
        selectedVillage,
        isLoggedIn,
        addSubmission,
        refreshSubmissions,
        toggleSidebar,
        setLanguage,
        setSelectedCategory,
        setSelectedVillage,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
