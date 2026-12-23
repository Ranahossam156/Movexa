import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { spacing } from '../../../core/theme';
import { CustomButton } from '../../../shared/components/CustomButton';
import { PasswordInput } from './PasswordInput';
import type { LoginFormErrors } from '../hooks/useLoginForm';
import MailIcon from '../../../assets/images/mail.svg';
import { AppTextInput } from './AppTextInput';
import { AppCheckbox } from './AppCheckbox';
import { useResponsive } from '../../../shared/hooks/useResponsive';

interface LoginFormProps {
  email: string;
  password: string;
  rememberMe: boolean;

  loading: boolean;
  emailLoading: boolean;

  errors: LoginFormErrors;
  isFilled: boolean;

  onEmailChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onToggleRememberMe: () => void;
  onSubmit: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  email,
  password,
  rememberMe,
  loading,
  emailLoading,
  errors,
  isFilled,
  onEmailChange,
  onPasswordChange,
  onToggleRememberMe,
  onSubmit,
}) => {
  const { t } = useTranslation();
  const { moderateScale } = useResponsive();

  return (
    <View style={styles.form}>
      <AppTextInput
        value={email}
        onChangeText={onEmailChange}
        placeholder={t('auth.emailPlaceholder')}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        error={errors.email}
        renderLeftIcon={color => (
          <MailIcon
            width={moderateScale(20)}
            height={moderateScale(20)}
            color={color}
          />
        )}
      />

      <PasswordInput
        value={password}
        onChangeText={onPasswordChange}
        placeholder={t('auth.passwordPlaceholder')}
        error={errors.password}
      />

      {/* <AppCheckbox
        label={t('auth.rememberMe')}
        checked={rememberMe}
        onToggle={onToggleRememberMe}
      /> */}

      <CustomButton
        title={t('auth.signIn')}
        onPress={onSubmit}
        loading={emailLoading}
        disabled={!isFilled || loading}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  form: { gap: spacing.md + 4 },
});
