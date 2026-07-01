'use client';

import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { CitizenSubmission, UserProfile, Language, IssueCategory } from './types';
import { submissions as initialSubmissions, currentUser as defaultUser } from './data';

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
  toggleSidebar: () => void;
  setLanguage: (lang: Language) => void;
  setSelectedCategory: (cat: IssueCategory | 'all') => void;
  setSelectedVillage: (village: string | 'all') => void;
  login: (role?: string) => void;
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

  const addSubmission = useCallback((submission: CitizenSubmission) => {
    setSubmissions(prev => [submission, ...prev]);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const login = useCallback((role?: string) => {
    if (role) {
      setUser(prev => ({
        ...prev,
        role: role as UserProfile['role'],
      }));
    }
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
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
