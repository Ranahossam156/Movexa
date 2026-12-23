import {
  getAuth,
  signInWithEmailAndPassword,
  signInWithCredential,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
} from '@react-native-firebase/auth';
import { Platform } from 'react-native';
import {
  GoogleSignin,
  isSuccessResponse,
} from '@react-native-google-signin/google-signin';
import {
  createUserWithEmailAndPassword,
  updateProfile,
} from '@react-native-firebase/auth';
import { ENV } from '../../../core/config/env';

export const configureGoogleSignIn = () => {
  GoogleSignin.configure({
    webClientId: ENV.GOOGLE_WEB_CLIENT_ID,
  });
};

export const authApi = {
  signUp: async (name: string, email: string, password: string) => {
    const auth = getAuth();

    const credential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );

    try {
      await updateProfile(credential.user, {
        displayName: name.trim(),
      });
    } catch (error) {
      console.warn('Failed to update user profile:', error);
    }

    return credential.user;
  },
  loginWithEmail: async (email: string, password: string) => {
    return signInWithEmailAndPassword(getAuth(), email, password);
  },

  loginWithGoogle: async () => {
    if (Platform.OS === 'android') {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });
    }

    const response = await GoogleSignin.signIn();

    if (!isSuccessResponse(response)) {
      return;
    }

    const idToken = response.data.idToken;

    if (!idToken) {
      throw new Error('Google ID token is missing');
    }

    const credential = GoogleAuthProvider.credential(idToken);

    return signInWithCredential(getAuth(), credential);
  },

  logout: async () => {
    await signOut(getAuth());

    try {
      await GoogleSignin.signOut();
    } catch {}
  },

  subscribeToAuthChanges: (
    callback: (
      user: {
        uid: string;
        email: string | null;
        displayName: string | null;
      } | null,
    ) => void,
  ) => {
    return onAuthStateChanged(getAuth(), user => {
      callback(
        user
          ? {
              uid: user.uid,
              email: user.email,
              displayName: user.displayName,
            }
          : null,
      );
    });
  },
};
