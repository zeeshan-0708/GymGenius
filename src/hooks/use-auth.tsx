
'use client';

import {
  useState,
  useEffect,
  createContext,
  useContext,
  ReactNode,
  Dispatch,
  SetStateAction,
} from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import * as AuthService from '@/lib/auth-service';
import type { LoginForm, SignUpForm } from '@/lib/types';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
  isAuthLoaded: boolean;
  signInWithEmail: (formData: LoginForm) => Promise<void>;
  signUpWithEmail: (formData: SignUpForm) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoaded, setIsAuthLoaded] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setIsAuthLoaded(true);
    });

    return () => unsubscribe();
  }, []);

  const signInWithEmail = async (formData: LoginForm) => {
    await AuthService.signInWithEmail(formData);
  };

  const signUpWithEmail = async (formData: SignUpForm) => {
    await AuthService.signUpWithEmail(formData);
  };

  const signInWithGoogle = async () => {
    await AuthService.signInWithGoogle();
  };

  const signOut = async () => {
    await AuthService.signOutUser();
    router.push('/login');
  };

  const sendPasswordReset = async (email: string) => {
    await AuthService.sendPasswordReset(email);
  }

  const value = {
    user,
    setUser,
    isAuthLoaded,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signOut,
    sendPasswordReset
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
