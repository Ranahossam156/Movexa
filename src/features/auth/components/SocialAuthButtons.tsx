import React from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import { radii, spacing, typography } from '../../../core/theme';
import { AppText } from '../../../shared/components/AppText';
import { useTheme } from '../../../shared/hooks/useTheme';
import GoogleIcon from '../../../assets/images/google.svg';
import { useRTL } from '../../../shared/hooks/useRTL';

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
  const { colors } = useTheme();
  const { flexDirection } = useRTL();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onGooglePress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={t('auth.continueWithGoogle')}
      style={[
        styles.button,
        {
          flexDirection,
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        disabled && !loading && styles.disabled,
      ]}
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
    borderWidth: 1,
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
    fontWeight: typography.weights.semiBold,
  },
});
