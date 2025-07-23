
'use client';

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { authService } from '@/services/auth';
import { useRouter } from 'next/navigation';
import { generateFakeWalletAddress } from '@/lib/utils';
import { mockUser, SimulatedUser } from '@/lib/mock-db';


interface AuthContextType {
  user: SimulatedUser | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updatedUser: SimulatedUser) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SimulatedUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking for a logged-in user
    const loggedInUser = localStorage.getItem('resi-user');
    if (loggedInUser) {
        setUser(JSON.parse(loggedInUser));
    }
    setLoading(false);
  }, []);

  const updateUser = (updatedUser: SimulatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('resi-user', JSON.stringify(updatedUser));
  }

  const login = async (email: string, pass: string) => {
    const loggedInUser = await authService.signIn(email, pass);
    updateUser(loggedInUser);
    router.push('/dashboard');
  }

  const signup = async (email: string, pass: string, name: string) => {
    const newUser = await authService.signUp(email, pass, name);
    updateUser(newUser);
    router.push('/dashboard');
  }
  
  const logout = async () => {
    await authService.signOut();
    setUser(null);
    localStorage.removeItem('resi-user');
    router.push('/');
  }

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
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
