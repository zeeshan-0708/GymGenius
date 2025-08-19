
'use client';

import {
  auth,
  googleProvider,
} from '@/lib/firebase';
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  updateEmail,
  sendPasswordResetEmail,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  type User,
  type Auth,
} from 'firebase/auth';
import type { LoginForm, SignUpForm } from '@/lib/types';


class AuthService {
  private auth: Auth;

  constructor() {
    this.auth = auth;
  }

  // --- Core Auth Methods ---

  async signUpWithEmail(formData: SignUpForm): Promise<User> {
    const userCredential = await createUserWithEmailAndPassword(this.auth, formData.email, formData.password!);
    await updateProfile(userCredential.user, { displayName: formData.name });
    return userCredential.user;
  }
  
  async signInWithEmail(formData: LoginForm): Promise<User> {
    const userCredential = await signInWithEmailAndPassword(this.auth, formData.email, formData.password!);
    return userCredential.user;
  }

  async signInWithGoogle(): Promise<User> {
    const result = await signInWithPopup(this.auth, googleProvider);
    return result.user;
  }

  async signOut(): Promise<void> {
    await firebaseSignOut(this.auth);
  }

  async sendPasswordReset(email: string): Promise<void> {
    await sendPasswordResetEmail(this.auth, email);
  }

  onAuthStateChange(callback: (user: User | null) => void) {
    return onAuthStateChanged(this.auth, callback);
  }


  // --- Profile Management ---
  
  async updateUserEmail(newEmail: string): Promise<void> {
    if (this.auth.currentUser) {
        await updateEmail(this.auth.currentUser, newEmail);
    } else {
        throw new Error("No user is currently signed in.");
    }
  }

  getCurrentUser(): User | null {
      return this.auth.currentUser;
  }
}

export const authService = new AuthService();
