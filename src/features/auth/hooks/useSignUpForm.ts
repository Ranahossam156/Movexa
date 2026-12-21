import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { signUpSchema } from '../validation/signUpSchema';
import { useAuthStore } from '../store/useAuthStore';
import { changeAppLanguage } from '../../../core/i18n';

interface SignUpErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

const getSignUpErrorKey = (error: unknown): string => {
  const code =
    error !== null && typeof error === 'object' && 'code' in error
      ? String(error.code)
      : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'auth.errors.emailAlreadyUsed';

    case 'auth/invalid-email':
      return 'auth.errors.emailInvalid';

    case 'auth/weak-password':
      return 'auth.errors.weakPassword';

    case 'auth/network-request-failed':
      return 'auth.errors.networkError';

    case 'auth/operation-not-allowed':
      return 'auth.errors.signUpDisabled';

    default:
      return 'auth.errors.unknown';
  }
};

export const useSignUpForm = () => {
  const { t, i18n } = useTranslation();

  const signUp = useAuthStore(state => state.signUp);
  const loginWithGoogle = useAuthStore(state => state.loginWithGoogle);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  type AuthLoadingType = 'email' | 'google' | null;

  const [loadingType, setLoadingType] = useState<AuthLoadingType>(null);

  const loading = loadingType !== null;
  const emailLoading = loadingType === 'email';
  const googleLoading = loadingType === 'google';
  const [errors, setErrors] = useState<SignUpErrors>({});

  const [authError, setAuthError] = useState<string | null>(null);

  const isFilled =
    name.trim().length > 0 &&
    email.trim().length > 0 &&
    password.length > 0 &&
    confirmPassword.length > 0;

  const handleNameChange = useCallback((text: string) => {
    setName(text);
    setAuthError(null);

    setErrors(prev => ({
      ...prev,
      name: undefined,
    }));
  }, []);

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
      confirmPassword: undefined,
    }));
  }, []);

  const handleConfirmPasswordChange = useCallback((text: string) => {
    setConfirmPassword(text);
    setAuthError(null);

    setErrors(prev => ({
      ...prev,
      confirmPassword: undefined,
    }));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (loading) {
      return;
    }

    const result = signUpSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;

      setErrors({
        name: fieldErrors.name?.[0] ? t(fieldErrors.name[0]) : undefined,

        email: fieldErrors.email?.[0] ? t(fieldErrors.email[0]) : undefined,

        password: fieldErrors.password?.[0]
          ? t(fieldErrors.password[0])
          : undefined,

        confirmPassword: fieldErrors.confirmPassword?.[0]
          ? t(fieldErrors.confirmPassword[0])
          : undefined,
      });

      return;
    }

    setErrors({});
    setAuthError(null);
    setLoadingType('email');

    try {
      await signUp(result.data.name, result.data.email, result.data.password);
    } catch (error) {
      setAuthError(t(getSignUpErrorKey(error)));
    } finally {
      setLoadingType(null);
    }
  }, [name, email, password, confirmPassword, loading, signUp, t]);
  const handleGoogleSignUp = useCallback(async () => {
    if (loading) {
      return;
    }

    setAuthError(null);
    setLoadingType('google');

    try {
      await loginWithGoogle();
    } catch (error) {
      setAuthError(t(getSignUpErrorKey(error)));
    } finally {
      setLoadingType(null);
    }
  }, [loginWithGoogle, loading, t]);

  const toggleLanguage = useCallback(async () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';

    await changeAppLanguage(nextLang);
  }, [i18n.language]);

  return {
    name,
    email,
    password,
    confirmPassword,
    loading,
    emailLoading,
    googleLoading,
    errors,
    authError,
    isFilled,

    handleNameChange,
    handleEmailChange,
    handlePasswordChange,
    handleConfirmPasswordChange,

    handleSubmit,
    handleGoogleSignUp,
    toggleLanguage,
  };
};
