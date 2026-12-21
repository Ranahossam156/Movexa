import { create } from 'zustand';
import { authApi } from '../api/authApi';

interface AuthState {
  isAuthenticated: boolean;
  isHydrated: boolean;

  userId: string | null;
  userEmail: string | null;

  hydrateSession: () => Promise<void>;

  login: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>;

  loginWithGoogle: () => Promise<void>;

  logout: () => Promise<void>;
}

let unsubscribeAuth: (() => void) | null = null;

export const useAuthStore = create<AuthState>(set => ({
  isAuthenticated: false,
  isHydrated: false,

  userId: null,
  userEmail: null,

  hydrateSession: async () => {
    if (unsubscribeAuth) {
      return;
    }

    unsubscribeAuth = authApi.subscribeToAuthChanges(user => {
      set({
        isAuthenticated: !!user,
        isHydrated: true,
        userId: user?.uid ?? null,
        userEmail: user?.email ?? null,
      });
    });
  },

  login: async (email, password, _rememberMe) => {
    await authApi.loginWithEmail(email, password);
  },

  loginWithGoogle: async () => {
    await authApi.loginWithGoogle();
  },

  logout: async () => {
    await authApi.logout();
  },
}));
