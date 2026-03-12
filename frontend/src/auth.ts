import type { FC } from 'react';

interface User {
  id: number;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  role: 'TEACHER' | 'STUDENT';
  subject: 'ENGLISH' | 'MUSIC' | 'GENERAL';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// In a real app, this would use Context or Redux
// For this MVP, we'll use localStorage and a simple class
class AuthService {
  private static instance: AuthService;
  private state: AuthState = {
    user: JSON.parse(localStorage.getItem('user') || 'null'),
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
  };

  private constructor() {}

  static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }
    return AuthService.instance;
  }

  getState(): AuthState {
    return this.state;
  }

  setAuth(user: User, token: string) {
    this.state = { user, token, isAuthenticated: true };
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  }

  logout() {
    this.state = { user: null, token: null, isAuthenticated: false };
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  }

  getSubject(): string {
    return this.state.user?.subject || 'GENERAL';
  }
}

export const authService = AuthService.getInstance();
