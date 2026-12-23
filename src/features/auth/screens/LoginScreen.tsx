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
import { useResponsive } from '../../../shared/hooks/useResponsive';
import { useTheme } from '../../../shared/hooks/useTheme';
import { AuthHeader } from '../components/AuthHeader';
import { AuthBrandHeader } from '../components/AuthBrandHeader';
import { LoginForm } from '../components/LoginForm';
import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { LabeledDivider } from '../components/LabeledDivider';
import { AuthFooterLink } from '../components/AuthFooterLink';
import { useLoginForm } from '../hooks/useLoginForm';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavigationProp>();
  const { isTablet } = useResponsive();
  const { colors } = useTheme();

  const {
    email,
    password,
    loading,
    emailLoading,
    googleLoading,
    errors,
    authError,
    isFilled,
    handleEmailChange,
    handlePasswordChange,
    handleSubmit,
    handleGoogleLogin,
    toggleLanguage,
  } = useLoginForm();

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
        scrollContent: {
          flexGrow: 1,
          paddingHorizontal: isTablet ? spacing.xl * 1.5 : spacing.lg,
          paddingBottom: spacing.xl,
        },
        errorContainer: {
          marginTop: spacing.md,
        },
        errorText: {
          textAlign: 'center',
        },
        socialSection: {
          marginTop: spacing.xl,
        },
        footer: {
          marginTop: spacing.xl,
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
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AuthHeader
            languageLabel={t('common.switchLang')}
            onToggleLanguage={toggleLanguage}
          />

          <AuthBrandHeader title={t('auth.title')} />

          <LoginForm
            email={email}
            password={password}
            loading={loading}
            emailLoading={emailLoading}
            errors={errors}
            isFilled={isFilled}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            onSubmit={handleSubmit}
          />

          {authError ? (
            <View style={styles.errorContainer}>
              <AppText
                variant="caption"
                color={colors.primary}
                style={styles.errorText}
              >
                {authError}
              </AppText>
            </View>
          ) : null}

          <View style={styles.socialSection}>
            <LabeledDivider label={t('auth.orContinueWith')} />
            <SocialAuthButtons
              onGooglePress={handleGoogleLogin}
              loading={googleLoading}
              disabled={loading}
            />
          </View>

          <View style={styles.footer}>
            <AuthFooterLink
              promptText={t('auth.noAccount')}
              actionText={t('auth.signUp')}
              onActionPress={() => navigation.navigate('SignUp')}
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
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  container: {
    width: '100%',
  },
  errorContainer: {
    marginTop: spacing.md,
  },
  errorText: {
    textAlign: 'center',
  },
  socialSection: {
    marginTop: spacing.xl,
  },
  footer: {
    marginTop: spacing.xl,
  },
});
