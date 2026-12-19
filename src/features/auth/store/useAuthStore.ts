import { create } from 'zustand';
import { storage, STORAGE_KEYS } from '../../../core/storage/storage';

interface SessionData {
  email: string;
  loggedInAt: string;
}

interface AuthState {
  isAuthenticated: boolean;
  isHydrated: boolean;
  userEmail: string | null;
  hydrateSession: () => Promise<void>;
  login: (
    email: string,
    password: string,
    rememberMe: boolean,
  ) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>(set => ({
  isAuthenticated: false,
  isHydrated: false,
  userEmail: null,

  hydrateSession: async () => {
    const raw = await storage.getItem(STORAGE_KEYS.AUTH_SESSION);
    if (raw) {
      try {
        const session: SessionData = JSON.parse(raw);
        set({
          isAuthenticated: true,
          userEmail: session.email,
          isHydrated: true,
        });
        return;
      } catch {
        await storage.removeItem(STORAGE_KEYS.AUTH_SESSION);
      }
    }
    set({ isAuthenticated: false, userEmail: null, isHydrated: true });
  },

  login: async (email, _password, rememberMe) => {
    await new Promise(res => setTimeout(res, 600));
    if (rememberMe) {
      const payload: SessionData = {
        email,
        loggedInAt: new Date().toISOString(),
      };
      await storage.setItem(STORAGE_KEYS.AUTH_SESSION, JSON.stringify(payload));
    }
    set({ isAuthenticated: true, userEmail: email });
  },

  logout: async () => {
    await storage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    set({ isAuthenticated: false, userEmail: null });
  },
}));
