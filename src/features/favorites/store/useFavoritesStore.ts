import { create } from 'zustand';
import { FavoriteMovie, PendingFavoriteOp } from '../types/favorite.types';
import { favoritesStorage } from '../services/favoritesStorage';
import { favoritesApi } from '../api/favoritesApi';

interface FavoritesState {
  activeUserId: string | null;
  favorites: Record<number, FavoriteMovie>;
  pendingOps: PendingFavoriteOp[];
  isLoading: boolean;
  isSyncing: boolean;
  isOffline: boolean;

  hydrateAndSync: (userId: string) => Promise<void>;
  addFavorite: (movie: FavoriteMovie) => Promise<void>;
  removeFavorite: (movieId: number) => Promise<void>;
  updateCachedFavorite: (movie: FavoriteMovie) => Promise<void>;
  syncPending: () => Promise<void>;
  clearOnLogout: () => Promise<void>;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  activeUserId: null,
  favorites: {},
  pendingOps: [],
  isLoading: false,
  isSyncing: false,
  isOffline: false,

  hydrateAndSync: async (userId: string) => {
    set({ activeUserId: userId, isLoading: true });

    const [localFavorites, localPending] = await Promise.all([
      favoritesStorage.loadFavorites(userId),
      favoritesStorage.loadPendingOps(userId),
    ]);

    set({
      favorites: localFavorites,
      pendingOps: localPending,
      isLoading: false,
    });

    set({ isSyncing: true });
    try {
      if (localPending.length > 0) {
        await favoritesApi.flushPendingOps(userId, localPending);
        await favoritesStorage.savePendingOps(userId, []);
        set({ pendingOps: [] });
      }

      const remoteFavorites = await favoritesApi.fetchUserFavorites(userId);
      await favoritesStorage.saveFavorites(userId, remoteFavorites);

      if (get().activeUserId === userId) {
        set({ favorites: remoteFavorites, isOffline: false });
      }
    } catch {
      if (get().activeUserId === userId) {
        set({ isOffline: true });
      }
    } finally {
      if (get().activeUserId === userId) {
        set({ isSyncing: false });
      }
    }
  },

  addFavorite: async (movie: FavoriteMovie) => {
    const { activeUserId, favorites, pendingOps } = get();
    if (!activeUserId) {
      return;
    }

    const updatedFavorites = { ...favorites, [movie.id]: movie };
    const newOp: PendingFavoriteOp = {
      type: 'add',
      movieId: movie.id,
      movie,
      timestamp: Date.now(),
    };
    const updatedPending = [
      ...pendingOps.filter(op => op.movieId !== movie.id),
      newOp,
    ];

    set({ favorites: updatedFavorites, pendingOps: updatedPending });
    await Promise.all([
      favoritesStorage.saveFavorites(activeUserId, updatedFavorites),
      favoritesStorage.savePendingOps(activeUserId, updatedPending),
    ]);

    try {
      await favoritesApi.saveFavorite(activeUserId, movie);
      const remaining = get().pendingOps.filter(
        op => op.movieId !== movie.id || op.timestamp !== newOp.timestamp,
      );
      set({ pendingOps: remaining, isOffline: false });
      await favoritesStorage.savePendingOps(activeUserId, remaining);
    } catch {
      set({ isOffline: true });
    }
  },

  removeFavorite: async (movieId: number) => {
    const { activeUserId, favorites, pendingOps } = get();
    if (!activeUserId) {
      return;
    }

    const updatedFavorites = { ...favorites };
    delete updatedFavorites[movieId];

    const newOp: PendingFavoriteOp = {
      type: 'remove',
      movieId,
      timestamp: Date.now(),
    };
    const updatedPending = [
      ...pendingOps.filter(op => op.movieId !== movieId),
      newOp,
    ];

    set({ favorites: updatedFavorites, pendingOps: updatedPending });
    await Promise.all([
      favoritesStorage.saveFavorites(activeUserId, updatedFavorites),
      favoritesStorage.savePendingOps(activeUserId, updatedPending),
    ]);

    try {
      await favoritesApi.removeFavorite(activeUserId, movieId);
      const remaining = get().pendingOps.filter(
        op => op.movieId !== movieId || op.timestamp !== newOp.timestamp,
      );
      set({ pendingOps: remaining, isOffline: false });
      await favoritesStorage.savePendingOps(activeUserId, remaining);
    } catch {
      set({ isOffline: true });
    }
  },

  updateCachedFavorite: async (movie: FavoriteMovie) => {
    const { activeUserId, favorites } = get();
    if (!activeUserId || !favorites[movie.id]) {
      return;
    }

    const updated = { ...favorites, [movie.id]: movie };
    set({ favorites: updated });
    await favoritesStorage.saveFavorites(activeUserId, updated);
    favoritesApi.saveFavorite(activeUserId, movie).catch(() => {});
  },

  syncPending: async () => {
    const { activeUserId, pendingOps, isSyncing } = get();
    if (!activeUserId || pendingOps.length === 0 || isSyncing) {
      return;
    }

    set({ isSyncing: true });
    try {
      await favoritesApi.flushPendingOps(activeUserId, pendingOps);
      await favoritesStorage.savePendingOps(activeUserId, []);
      set({ pendingOps: [], isOffline: false });
    } catch {
      set({ isOffline: true });
    } finally {
      set({ isSyncing: false });
    }
  },

  clearOnLogout: async () => {
    const { activeUserId, pendingOps } = get();
    if (activeUserId) {
      if (pendingOps.length > 0) {
        try {
          await favoritesApi.flushPendingOps(activeUserId, pendingOps);
        } catch {}
      }
      await favoritesStorage.clearUserFavorites(activeUserId);
    }

    set({
      activeUserId: null,
      favorites: {},
      pendingOps: [],
      isLoading: false,
      isSyncing: false,
      isOffline: false,
    });
  },
}));
