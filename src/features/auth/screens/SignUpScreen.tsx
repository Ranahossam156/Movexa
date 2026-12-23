import React, { useMemo } from 'react';
import {
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { spacing } from '../../../core/theme';
import type { AuthStackParamList } from '../../../app/navigation/types';
import { AppText } from '../../../shared/components/AppText';
import { CustomButton } from '../../../shared/components/CustomButton';
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import { AuthHeader } from '../components/AuthHeader';
import { AuthBrandHeader } from '../components/AuthBrandHeader';
import { AuthFooterLink } from '../components/AuthFooterLink';
import { AppTextInput } from '../components/AppTextInput';
import { PasswordInput } from '../components/PasswordInput';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { LabeledDivider } from '../components/LabeledDivider';
import { useSignUpForm } from '../hooks/useSignUpForm';
import MailIcon from '../../../assets/images/mail.svg';
import UserIcon from '../../../assets/images/user.svg';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'SignUp'>;

export const SignUpScreen: React.FC = () => {
  const { t } = useTranslation();
  const { moderateScale, isTablet } = useResponsive();
  const { colors } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const {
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
  } = useSignUpForm();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safeArea: {
          flex: 1,
          backgroundColor: colors.background,
        },
        flex: {
          flex: 1,
        },
        content: {
          flexGrow: 1,
          paddingHorizontal: isTablet ? spacing.xl * 1.5 : spacing.lg,
          paddingBottom: spacing.xl,
        },
        form: {
          gap: spacing.md + 4,
        },
        error: {
          textAlign: 'center',
        },
        footer: {
          marginTop: spacing.xl,
        },
        socialSection: {
          gap: spacing.md,
          marginBottom: spacing.md,
        },
      }),
    [colors.background, isTablet],
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader
            languageLabel={t('common.switchLang')}
            onToggleLanguage={toggleLanguage}
          />

          <AuthBrandHeader title={t('auth.signUpTitle')} />

          <View style={styles.form}>
            <AppTextInput
              value={name}
              onChangeText={handleNameChange}
              placeholder={t('auth.namePlaceholder')}
              autoCapitalize="words"
              autoCorrect={false}
              autoComplete="name"
              error={errors.name}
              renderLeftIcon={color => (
                <UserIcon
                  width={moderateScale(20)}
                  height={moderateScale(20)}
                  color={color}
                />
              )}
            />

            <AppTextInput
              value={email}
              onChangeText={handleEmailChange}
              placeholder={t('auth.emailPlaceholder')}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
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
              onChangeText={handlePasswordChange}
              placeholder={t('auth.passwordPlaceholder')}
              autoComplete="new-password"
              error={errors.password}
            />

            <PasswordInput
              value={confirmPassword}
              onChangeText={handleConfirmPasswordChange}
              placeholder={t('auth.confirmPasswordPlaceholder')}
              autoComplete="new-password"
              error={errors.confirmPassword}
            />

            {authError ? (
              <AppText
                variant="caption"
                color={colors.primary}
                style={styles.error}
              >
                {authError}
              </AppText>
            ) : null}

            <CustomButton
              title={t('auth.createAccount')}
              onPress={handleSubmit}
              loading={emailLoading}
              disabled={!isFilled || loading}
            />
          </View>

          <View style={styles.footer}>
            <View style={styles.socialSection}>
              <LabeledDivider label={t('auth.orContinueWith')} />
              <SocialAuthButtons
                onGooglePress={handleGoogleSignUp}
                loading={googleLoading}
                disabled={loading}
              />
            </View>

            <AuthFooterLink
              promptText={t('auth.haveAccount')}
              actionText={t('auth.signIn')}
              onActionPress={() => navigation.goBack()}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  container: {
    width: '100%',
    maxWidth: 500,
  },
  form: {
    gap: spacing.md + 4,
  },
  error: {
    textAlign: 'center',
  },
  footer: {
    marginTop: spacing.xl,
  },
  socialSection: {
    gap: spacing.md,
    marginBottom: spacing.md,
  },
});
