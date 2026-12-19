import React from 'react';
import {
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { AuthHeader } from '../components/AuthHeader';
import { AuthBrandHeader } from '../components/AuthBrandHeader';
import { LoginForm } from '../components/LoginForm';
// import { SocialAuthButtons } from '../components/SocialAuthButtons';
import { AuthFooterLink } from '../components/AuthFooterLink';
import { useLoginForm } from '../hooks/useLoginForm';
// import { LabeledDivider } from '../components/LabeledDivider';

export const LoginScreen: React.FC = () => {
  const { t } = useTranslation();
  const {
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
  } = useLoginForm();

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
            rememberMe={rememberMe}
            loading={loading}
            errors={errors}
            isFilled={isFilled}
            onEmailChange={handleEmailChange}
            onPasswordChange={handlePasswordChange}
            onToggleRememberMe={toggleRememberMe}
            onSubmit={handleSubmit}
          />

          {/* <TouchableOpacity style={styles.forgotButton}>
            <AppText variant="label" color={colors.primary}>
              {t('auth.forgotPassword')}
            </AppText>
          </TouchableOpacity> */}

          {/* <LabeledDivider label={t('auth.orContinueWith')} /> */}

          {/* <SocialAuthButtons /> */}

          {/* <AuthFooterLink
            promptText={t('auth.noAccount')}
            actionText={t('auth.signUp')}
          /> */}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  forgotButton: {
    alignItems: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
});
