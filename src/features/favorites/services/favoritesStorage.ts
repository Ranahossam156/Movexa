import {
  storage,
  getFavoritesStorageKey,
  getFavoritesPendingKey,
} from '../../../core/storage/storage';
import { FavoriteMovie, PendingFavoriteOp } from '../types/favorite.types';

export const favoritesStorage = {
  loadFavorites: async (
    userId: string,
  ): Promise<Record<number, FavoriteMovie>> => {
    const raw = await storage.getItem(getFavoritesStorageKey(userId));
    if (!raw) {
      return {};
    }
    try {
      return JSON.parse(raw) as Record<number, FavoriteMovie>;
    } catch {
      return {};
    }
  },

  saveFavorites: async (
    userId: string,
    favorites: Record<number, FavoriteMovie>,
  ): Promise<void> => {
    await storage.setItem(
      getFavoritesStorageKey(userId),
      JSON.stringify(favorites),
    );
  },

  loadPendingOps: async (userId: string): Promise<PendingFavoriteOp[]> => {
    const raw = await storage.getItem(getFavoritesPendingKey(userId));
    if (!raw) {
      return [];
    }
    try {
      return JSON.parse(raw) as PendingFavoriteOp[];
    } catch {
      return [];
    }
  },

  savePendingOps: async (
    userId: string,
    ops: PendingFavoriteOp[],
  ): Promise<void> => {
    await storage.setItem(getFavoritesPendingKey(userId), JSON.stringify(ops));
  },

  clearUserFavorites: async (userId: string): Promise<void> => {
    await Promise.all([
      storage.removeItem(getFavoritesStorageKey(userId)),
      storage.removeItem(getFavoritesPendingKey(userId)),
    ]);
  },
};
