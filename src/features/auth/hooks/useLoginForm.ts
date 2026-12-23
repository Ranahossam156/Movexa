import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { loginSchema } from '../validation/loginSchema';
import { useAuthStore } from '../store/useAuthStore';
import { changeAppLanguage } from '../../../core/i18n';

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

const getAuthErrorKey = (error: unknown): string => {
  const code =
    error !== null && typeof error === 'object' && 'code' in error
      ? String(error.code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
    case 'auth/invalid-email':
      return 'auth.errors.invalidCredentials';

    case 'auth/user-disabled':
      return 'auth.errors.userDisabled';

    case 'auth/network-request-failed':
      return 'auth.errors.networkError';

    case 'auth/too-many-requests':
      return 'auth.errors.tooManyRequests';

    case 'auth/account-exists-with-different-credential':
      return 'auth.errors.accountExists';

    default:
      return 'auth.errors.unknown';
  }
};

export const useLoginForm = () => {
  const { t, i18n } = useTranslation();

  const login = useAuthStore(state => state.login);

  const loginWithGoogle = useAuthStore(state => state.loginWithGoogle);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [rememberMe, setRememberMe] = useState(true);

  type AuthLoadingType = 'email' | 'google' | null;

  const [loadingType, setLoadingType] = useState<AuthLoadingType>(null);

  const loading = loadingType !== null;
  const emailLoading = loadingType === 'email';
  const googleLoading = loadingType === 'google';
  const [errors, setErrors] = useState<LoginFormErrors>({});

  const [authError, setAuthError] = useState<string | null>(null);

  const isFilled = email.trim().length > 0 && password.length > 0;

  const handleEmailChange = useCallback((text: string) => {
    setEmail(text);
    setAuthError(null);

    setErrors(prev => ({
      ...prev,
      email: undefined,
    }));
  }, []);

  const handlePasswordChange = useCallback((text: string) => {
    setPassword(text);
    setAuthError(null);

    setErrors(prev => ({
      ...prev,
      password: undefined,
    }));
  }, []);

  const toggleRememberMe = useCallback(() => {
    setRememberMe(prev => !prev);
  }, []);

  const handleSubmit = useCallback(async () => {
    if (loading) {
      return;
    }

    const result = loginSchema.safeParse({
      email,
      password,
      rememberMe,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        email: fieldErrors.email?.[0] ? t(fieldErrors.email[0]) : undefined,

        password: fieldErrors.password?.[0]
          ? t(fieldErrors.password[0])
          : undefined,
      });

      return;
    }

    setErrors({});
    setAuthError(null);
    setLoadingType('email');
    try {
      await login(
        result.data.email,
        result.data.password,
        result.data.rememberMe,
      );
    } catch (error) {
      setAuthError(t(getAuthErrorKey(error)));
    } finally {
      setLoadingType(null);
    }
  }, [email, password, rememberMe, login, loading, t]);

  const handleGoogleLogin = useCallback(async () => {
    if (loading) {
      return;
    }

    setAuthError(null);
    setLoadingType('google');

    try {
      await loginWithGoogle();
    } catch (error) {
      setAuthError(t(getAuthErrorKey(error)));
    } finally {
      setLoadingType(null);
    }
  }, [loginWithGoogle, loading, t]);

  const toggleLanguage = useCallback(async () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';

    await changeAppLanguage(nextLang);
  }, [i18n.language]);

  return {
    email,
    password,
    rememberMe,

    loading,
    emailLoading,
    googleLoading,

    errors,
    authError,
    isFilled,

    handleEmailChange,
    handlePasswordChange,
    toggleRememberMe,

    handleSubmit,
    handleGoogleLogin,
    toggleLanguage,
  };
};
