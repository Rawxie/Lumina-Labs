import React, { createContext, useContext, useState, useEffect } from 'react';

type UserProgress = {
  completedLessons: string[];
  completedCourses: string[];
  labScores: Record<string, number>;
};

type AuthContextType = {
  user: { name: string; email: string } | null;
  login: (name: string, email: string) => void;
  logout: () => void;
  progress: UserProgress;
  markLessonComplete: (lessonId: string) => void;
  submitLabScore: (courseId: string, score: number) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [progress, setProgress] = useState<UserProgress>({
    completedLessons: [],
    completedCourses: [],
    labScores: {},
  });

  // Load from local storage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('lumina_user');
    const savedProgress = localStorage.getItem('lumina_progress');
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedProgress) setProgress(JSON.parse(savedProgress));
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (user) localStorage.setItem('lumina_user', JSON.stringify(user));
    else localStorage.removeItem('lumina_user');
    
    localStorage.setItem('lumina_progress', JSON.stringify(progress));
  }, [user, progress]);

  const login = (name: string, email: string) => setUser({ name, email });
  const logout = () => setUser(null);

  const markLessonComplete = (lessonId: string) => {
    setProgress(prev => ({
      ...prev,
      completedLessons: Array.from(new Set([...prev.completedLessons, lessonId]))
    }));
  };

  const submitLabScore = (courseId: string, score: number) => {
    setProgress(prev => ({
      ...prev,
      labScores: { ...prev.labScores, [courseId]: score },
      completedCourses: score >= 70 ? Array.from(new Set([...prev.completedCourses, courseId])) : prev.completedCourses
    }));
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, progress, markLessonComplete, submitLabScore }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
