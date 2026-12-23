import {
  getFirestore,
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  writeBatch,
} from '@react-native-firebase/firestore';
import { FavoriteMovie, PendingFavoriteOp } from '../types/favorite.types';

const getUserFavoritesCollection = (userId: string) =>
  collection(getFirestore(), 'users', userId, 'favorites');

const getFavoriteDoc = (userId: string, movieId: number) =>
  doc(getFirestore(), 'users', userId, 'favorites', String(movieId));

export const favoritesApi = {
  fetchUserFavorites: async (
    userId: string,
  ): Promise<Record<number, FavoriteMovie>> => {
    const snapshot = await getDocs(getUserFavoritesCollection(userId));
    const map: Record<number, FavoriteMovie> = {};
    snapshot.forEach(docSnap => {
      const data = docSnap.data() as FavoriteMovie;
      if (data && typeof data.id === 'number') {
        map[data.id] = data;
      }
    });
    return map;
  },

  saveFavorite: async (userId: string, movie: FavoriteMovie): Promise<void> => {
    await setDoc(getFavoriteDoc(userId, movie.id), movie);
  },

  removeFavorite: async (userId: string, movieId: number): Promise<void> => {
    await deleteDoc(getFavoriteDoc(userId, movieId));
  },

  flushPendingOps: async (
    userId: string,
    ops: PendingFavoriteOp[],
  ): Promise<void> => {
    if (ops.length === 0) {
      return;
    }

    const db = getFirestore();
    const batch = writeBatch(db);

    const latestByMovie = new Map<number, PendingFavoriteOp>();
    ops.forEach(op => latestByMovie.set(op.movieId, op));

    latestByMovie.forEach(op => {
      const ref = getFavoriteDoc(userId, op.movieId);
      if (op.type === 'add' && op.movie) {
        batch.set(ref, op.movie);
      } else if (op.type === 'remove') {
        batch.delete(ref);
      }
    });

    await batch.commit();
  },
};
