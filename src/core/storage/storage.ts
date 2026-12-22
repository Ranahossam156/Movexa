import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  LANGUAGE: '@movie_explorer_language',
  THEME: '@movie_explorer_theme',
  FAVORITES_PREFIX: '@movexa_favorites_',
  FAVORITES_PENDING_PREFIX: '@movexa_favorites_pending_',
} as const;

export const getFavoritesStorageKey = (userId: string) =>
  `${STORAGE_KEYS.FAVORITES_PREFIX}${userId}`;

export const getFavoritesPendingKey = (userId: string) =>
  `${STORAGE_KEYS.FAVORITES_PENDING_PREFIX}${userId}`;

export const storage = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await AsyncStorage.setItem(key, value);
    } catch {}
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await AsyncStorage.removeItem(key);
    } catch {}
  },
};
