import { create } from 'zustand';
import { storage, STORAGE_KEYS } from '../storage/storage';
import { Colors, ThemeMode, darkColors, lightColors } from './colors';

interface ThemeState {
  mode: ThemeMode;
  isDark: boolean;
  colors: Colors;
  hydrateTheme: () => Promise<void>;
  setTheme: (mode: ThemeMode) => Promise<void>;
  toggleTheme: () => Promise<void>;
}

const getPalette = (mode: ThemeMode): Colors =>
  mode === 'dark' ? darkColors : lightColors;

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'dark',
  isDark: true,
  colors: darkColors,

  hydrateTheme: async () => {
    const saved = (await storage.getItem(
      STORAGE_KEYS.THEME,
    )) as ThemeMode | null;
    const mode: ThemeMode = saved === 'light' ? 'light' : 'dark';
    set({ mode, isDark: mode === 'dark', colors: getPalette(mode) });
  },

  setTheme: async (mode: ThemeMode) => {
    set({ mode, isDark: mode === 'dark', colors: getPalette(mode) });
    await storage.setItem(STORAGE_KEYS.THEME, mode);
  },

  toggleTheme: async () => {
    const next: ThemeMode = get().mode === 'dark' ? 'light' : 'dark';
    await get().setTheme(next);
  },
}));
