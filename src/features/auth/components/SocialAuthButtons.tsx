import React from 'react';

import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

import Ionicons from '@react-native-vector-icons/ionicons';

import { useTranslation } from 'react-i18next';

import { colors, radii, spacing, typography } from '../../../core/theme';

import { AppText } from '../../../shared/components/AppText';
import GoogleIcon from '../../../assets/images/google.svg';
interface SocialAuthButtonsProps {
  onGooglePress: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export const SocialAuthButtons: React.FC<SocialAuthButtonsProps> = ({
  onGooglePress,
  loading = false,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onGooglePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={t('auth.continueWithGoogle')}
      style={[styles.button, disabled && !loading && styles.disabled]}
    >
      {loading ? (
        <ActivityIndicator color={colors.textPrimary} />
      ) : (
        <>
          <GoogleIcon width={22} height={22} color={colors.textPrimary} />

          <AppText variant="label" style={styles.text}>
            {t('auth.continueWithGoogle')}
          </AppText>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 56,
    borderRadius: radii.full,
    backgroundColor: colors.surface,

    borderWidth: 1,
    borderColor: colors.border,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

    gap: spacing.md,
    paddingHorizontal: spacing.md,
  },

  disabled: {
    opacity: 0.5,
  },

  text: {
    color: colors.textPrimary,
    fontWeight: typography.weights.semiBold,
  },
});
