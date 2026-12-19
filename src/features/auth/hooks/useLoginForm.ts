import { useState, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { loginSchema } from '../validation/loginSchema';
import { useAuthStore } from '../store/useAuthStore';
import { changeAppLanguage } from '../../../core/i18n';

export interface LoginFormErrors {
  email?: string;
  password?: string;
}

export const useLoginForm = () => {
  const { t, i18n } = useTranslation();
  const login = useAuthStore(s => s.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<LoginFormErrors>({});

  const isFilled = email.trim().length > 0 && password.length > 0;

  const handleEmailChange = useCallback((text: string) => {
    setEmail(text);
    setErrors(prev => (prev.email ? { ...prev, email: undefined } : prev));
  }, []);

  const handlePasswordChange = useCallback((text: string) => {
    setPassword(text);
    setErrors(prev =>
      prev.password ? { ...prev, password: undefined } : prev,
    );
  }, []);

  const toggleRememberMe = useCallback(() => {
    setRememberMe(prev => !prev);
  }, []);

  const handleSubmit = useCallback(async () => {
    const result = loginSchema.safeParse({ email, password, rememberMe });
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
    setLoading(true);
    try {
      await login(
        result.data.email,
        result.data.password,
        result.data.rememberMe,
      );
    } finally {
      setLoading(false);
    }
  }, [email, password, rememberMe, login, t]);

  const toggleLanguage = useCallback(async () => {
    const nextLang = i18n.language === 'ar' ? 'en' : 'ar';
    await changeAppLanguage(nextLang);
  }, [i18n.language]);

  return {
    email,
    password,
    rememberMe,
    loading,
    errors,
    isFilled,
    handleEmailChange,
    handlePasswordChange,
    toggleRememberMe,
    handleSubmit,
    toggleLanguage,
  };
};
