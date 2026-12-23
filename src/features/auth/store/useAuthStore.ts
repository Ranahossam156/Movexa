import { create } from 'zustand';
import { authApi } from '../api/authApi';
import { useFavoritesStore } from '../../favorites/store/useFavoritesStore';

interface AuthState {
  isAuthenticated: boolean;
  isHydrated: boolean;
  userId: string | null;
  userEmail: string | null;
  userName: string | null;

  hydrateSession: () => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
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
  userName: null,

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
        userName: user?.displayName ?? null,
      });
    });
  },

  signUp: async (name, email, password) => {
    await authApi.signUp(name, email, password);
  },

  login: async (email, password, _rememberMe) => {
    await authApi.loginWithEmail(email, password);
  },

  loginWithGoogle: async () => {
    await authApi.loginWithGoogle();
  },

  logout: async () => {
    await useFavoritesStore.getState().clearOnLogout();
    await authApi.logout();
  },
}));
